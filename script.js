// The booking form is visual only: nothing is sent or stored.
const form = document.getElementById("booking-form");
const formStatus = document.getElementById("form-status");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  formStatus.textContent = "Online booking is not available yet.";
});

// Enabled only once the handler above is in place.
form.querySelector('button[type="submit"]').disabled = false;

// Photo carousel
const carousel = document.querySelector(".carousel");
const track = carousel.querySelector(".carousel-track");
const slideCount = track.children.length;
const dots = carousel.querySelector(".carousel-dots");
const toggle = carousel.querySelector(".carousel-toggle");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

let current = 0;
let playing = !reducedMotion.matches;
let hovering = false;
let focused = false;
let timer;
let scrollTimer;

function markCurrent(index) {
  current = index;
  [...dots.children].forEach((dot, i) => dot.setAttribute("aria-current", i === index));
}

// Restarts the countdown, so a manual change always gets the full delay.
function schedule() {
  clearInterval(timer);
  toggle.textContent = playing ? "Pause" : "Play";
  if (playing && !hovering && !focused) {
    timer = setInterval(() => show(current + 1), 5000);
  }
}

function show(index) {
  markCurrent((index + slideCount) % slideCount);
  track.scrollTo({ left: current * track.clientWidth });
}

function choose(index) {
  show(index);
  schedule();
}

for (let i = 0; i < slideCount; i++) {
  const dot = document.createElement("button");
  dot.type = "button";
  dot.className = "carousel-dot";
  dot.setAttribute("aria-label", `Show photo ${i + 1}`);
  dot.addEventListener("click", () => choose(i));
  dots.append(dot);
}

carousel.querySelector(".carousel-prev").addEventListener("click", () => choose(current - 1));
carousel.querySelector(".carousel-next").addEventListener("click", () => choose(current + 1));

toggle.addEventListener("click", () => {
  playing = !playing;
  focused = false; // Pressing Play should start it even though the button has focus.
  schedule();
});

// Keeps the dots right after a swipe or manual scroll.
track.addEventListener("scroll", () => {
  clearTimeout(scrollTimer);
  scrollTimer = setTimeout(() => markCurrent(Math.round(track.scrollLeft / track.clientWidth)), 100);
});

carousel.addEventListener("pointerenter", (event) => {
  hovering = event.pointerType === "mouse";
  schedule();
});

carousel.addEventListener("pointerleave", () => {
  hovering = false;
  schedule();
});

// Only keyboard focus pauses; a mouse click on a button should not.
carousel.addEventListener("focusin", (event) => {
  focused = event.target.matches(":focus-visible");
  schedule();
});

carousel.addEventListener("focusout", () => {
  focused = false;
  schedule();
});

window.addEventListener("resize", () => show(current));

carousel.querySelectorAll("[hidden]").forEach((element) => (element.hidden = false));
markCurrent(0);
schedule();
