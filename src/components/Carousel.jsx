import { useEffect, useRef, useState } from "react";
import { photos } from "../data/hotel.js";

export default function Carousel() {
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(
    () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const [hovering, setHovering] = useState(false);
  const [focused, setFocused] = useState(false);
  const trackRef = useRef(null);
  const scrollTimer = useRef();

  function show(index) {
    const next = (index + photos.length) % photos.length;
    setCurrent(next);
    const track = trackRef.current;
    track.scrollTo({ left: next * track.clientWidth });
  }

  // Depends on `current`, so a manual change always gets the full delay.
  useEffect(() => {
    if (!playing || hovering || focused) return;
    const timer = setTimeout(() => show(current + 1), 5000);
    return () => clearTimeout(timer);
  }, [current, playing, hovering, focused]);

  useEffect(() => {
    const realign = () => show(current);
    window.addEventListener("resize", realign);
    return () => window.removeEventListener("resize", realign);
  }, [current]);

  useEffect(() => () => clearTimeout(scrollTimer.current), []);

  // Keeps the dots right after a swipe or manual scroll.
  function handleScroll() {
    clearTimeout(scrollTimer.current);
    scrollTimer.current = setTimeout(() => {
      const track = trackRef.current;
      setCurrent(Math.round(track.scrollLeft / track.clientWidth));
    }, 100);
  }

  function togglePlaying() {
    setPlaying(!playing);
    setFocused(false); // Pressing Play should start it even though the button has focus.
  }

  return (
    <section
      className="carousel"
      aria-roledescription="carousel"
      aria-label="Photos of Aurelia"
      onPointerEnter={(event) => setHovering(event.pointerType === "mouse")}
      onPointerLeave={() => setHovering(false)}
      // Only keyboard focus pauses; a mouse click on a button should not.
      onFocus={(event) => setFocused(event.target.matches(":focus-visible"))}
      onBlur={() => setFocused(false)}
    >
      <ul className="carousel-track" tabIndex={0} ref={trackRef} onScroll={handleScroll}>
        {photos.map((photo, i) => (
          <li
            key={photo.src}
            className="carousel-slide"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${photos.length}`}
          >
            <img
              className={photo.className}
              src={photo.src}
              width="1920"
              height={photo.height}
              alt={photo.alt}
            />
          </li>
        ))}
      </ul>
      <button
        className="carousel-button carousel-prev"
        type="button"
        aria-label="Previous photo"
        onClick={() => show(current - 1)}
      >
        &#10094;
      </button>
      <button
        className="carousel-button carousel-next"
        type="button"
        aria-label="Next photo"
        onClick={() => show(current + 1)}
      >
        &#10095;
      </button>
      <div className="carousel-bar">
        <div className="carousel-dots">
          {photos.map((photo, i) => (
            <button
              key={photo.src}
              type="button"
              className="carousel-dot"
              aria-label={`Show photo ${i + 1}`}
              aria-current={i === current}
              onClick={() => show(i)}
            />
          ))}
        </div>
        <button className="carousel-toggle" type="button" onClick={togglePlaying}>
          {playing ? "Pause" : "Play"}
        </button>
      </div>
    </section>
  );
}
