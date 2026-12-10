import { useEffect, useRef, useState } from "react";
import { photos } from "../data/hotel.js";

// A row of photos streaming round the inside of a cylinder: flat in the middle,
// curling toward the viewer at the ends. A CSS box can't bend, so each tile is
// cut into vertical strips, each one a flat facet of the cylinder. The tile
// moves as a whole (one animation), and its delay sets where on the arc it is.

const SPEED = 4; // Seconds for the row to advance by one tile.
const TILE_HEIGHT = 44; // % of the carousel's height.
const MAX_WIDTH = 55; // Widest a tile may be, as a % of the carousel's width.
const ASPECT = 16 / 9;
const GAP = 6; // % of a tile's height.
const SLICES = 16;
const CAMERA = 1.6; // Camera distance, as a multiple of the cylinder's radius.
const BEND = (80 * Math.PI) / 180; // How far round the arc the frame's edge is.

// Cylinder radius, as a share of the width, that puts the frame's edge at BEND.
const RADIUS = (CAMERA - 1 + Math.cos(BEND)) / (2 * CAMERA * Math.sin(BEND));

const SHARE = ASPECT / SLICES;
const round = (n) => +n.toFixed(4);

// Lays the loop on the cylinder. Angles are in degrees: `unit` is the arc one
// tile-height spans, `limit` is where a tile is wholly off-screen, and `sweep`
// is where the loop wraps (never before `limit`, so wrapping is out of sight).
function measure(width, height) {
  const h = Math.min((TILE_HEIGHT / 100) * height, ((MAX_WIDTH / 100) * width) / ASPECT);
  const radius = width * RADIUS;
  if (!(h > 0) || !(radius > 0)) return { columns: 2, sweep: 0, unit: 0, limit: 0 };
  const deg = (rad) => (rad * 180) / Math.PI;
  const unit = deg(h / radius);
  const pitch = (ASPECT + GAP / 100) * unit;
  const limit = deg(BEND) + (ASPECT * unit) / 2;
  const columns = Math.min(60, Math.max(2, Math.ceil((2 * limit) / pitch)));
  const sweep = round((columns * pitch) / 2);
  return { columns, sweep, unit: round(unit), limit: round(Math.min(sweep, limit)) };
}

// Every length is a multiple of the tile's height.
const size = (n) =>
  `calc(${round(n)} * min(${TILE_HEIGHT}cqh, ${round(MAX_WIDTH / ASPECT)}cqw))`;

// Out to the cylinder's axis, round it, and back in.
const turn = (deg) => {
  const radius = `${round(100 * RADIUS)}cqw`;
  return `translateZ(${radius}) rotateY(${round(deg)}deg) translateZ(-${radius})`;
};

export default function Carousel() {
  const ref = useRef(null);
  const [layout, setLayout] = useState(null);
  // Which photo each tile shows. It only changes while the tile is off-screen.
  const [shown, setShown] = useState({});
  const [playing, setPlaying] = useState(
    () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      const next = measure(entry.contentRect.width, entry.contentRect.height);
      setLayout((prev) =>
        prev?.columns === next.columns && prev.sweep === next.sweep && prev.unit === next.unit
          ? prev
          : next
      );
    });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const { columns, sweep, unit, limit } = layout ?? measure(1200, 560);
  const duration = columns * SPEED;

  // Tiles are hidden beyond `limit`, including any swinging behind the camera.
  const hide = round(((sweep - limit) / (2 * sweep || 1)) * 100);
  const keyframes =
    `@keyframes carousel-orbit{` +
    `from{transform:${turn(-sweep)}}to{transform:${turn(sweep)}}` +
    `0%,${hide}%,${100 - hide}%,100%{visibility:hidden}` +
    `${hide + 0.001}%,${100 - hide - 0.001}%{visibility:visible}}`;

  return (
    <section
      ref={ref}
      className="carousel"
      aria-roledescription="carousel"
      aria-label="Photos of Aurelia"
    >
      <style>{keyframes}</style>

      {/* The moving strips are decoration; screen readers get this list instead. */}
      <ul className="visually-hidden">
        {photos.map((photo) => (
          <li key={photo.src}>{photo.alt}</li>
        ))}
      </ul>

      <div
        className="carousel-stage"
        aria-hidden="true"
        style={{
          opacity: layout ? 1 : 0,
          perspective: `${round(100 * RADIUS * CAMERA)}cqw`,
        }}
      >
        {Array.from({ length: columns }, (_, t) => {
          const first = columns - 1 - t; // Numbers tiles in the order they come on.
          const photo = photos[(shown[t] ?? first) % photos.length];
          return (
            <div
              key={t}
              className="carousel-tile"
              style={{
                left: `calc(50% - ${size(ASPECT / 2)})`,
                top: `calc(50% - ${size(0.5)})`,
                width: size(ASPECT),
                height: size(1),
                animationDuration: `${duration}s`,
                animationDelay: `${-t * SPEED}s`,
                animationPlayState: playing ? "running" : "paused",
              }}
              onAnimationIteration={(event) => {
                const lap = Math.round(event.elapsedTime / duration);
                setShown((prev) => ({ ...prev, [t]: lap * columns + first }));
              }}
            >
              {Array.from({ length: SLICES }, (_, k) => (
                <div
                  key={k}
                  className="carousel-slice"
                  style={{
                    left: size((ASPECT - SHARE) / 2),
                    // A pixel of overlap stops hairlines between neighbours.
                    width: k === SLICES - 1 ? size(SHARE) : `calc(${size(SHARE)} + 1px)`,
                    transform: turn((ASPECT / 2 - (k + 0.5) * SHARE) * unit),
                  }}
                >
                  <img
                    className={photo.className}
                    src={photo.src}
                    alt=""
                    draggable={false}
                    style={{ left: size(-k * SHARE), width: size(ASPECT) }}
                  />
                </div>
              ))}
            </div>
          );
        })}
      </div>

      <button className="carousel-toggle" type="button" onClick={() => setPlaying(!playing)}>
        {playing ? "Pause" : "Play"}
      </button>
    </section>
  );
}
