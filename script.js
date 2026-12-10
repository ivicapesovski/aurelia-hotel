// AI assistant settings. Anyone visiting the site can read this key in the
// browser, so never publish or commit a real one.
const OPENAI_API_KEY = "";
const OPENAI_MODEL = "gpt-6-luna";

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

// AI assistant
const chat = document.querySelector(".chat");
const chatPanel = chat.querySelector(".chat-panel");
const chatOpen = chat.querySelector(".chat-open");
const chatMessages = chat.querySelector(".chat-messages");
const chatForm = chat.querySelector(".chat-form");
const chatInput = chatForm.querySelector("input");
const chatSend = chatForm.querySelector(".chat-send");

// The hotel facts are read from the page, so there is only one place to update them.
const hotelInfo = ["#about", "#rooms", "#amenities", "#contact"]
  .map((id) => document.querySelector(id).innerText)
  .join("\n\n");

const chatHistory = [
  {
    role: "system",
    content:
      "You are the friendly assistant on the website of Aurelia Hotel. " +
      "Answer briefly, in plain text, using only the hotel information below. " +
      "If it does not cover the question, say you do not know and give the hotel's contact details. " +
      "You cannot make or confirm bookings, and online booking is not available yet.\n\n" +
      hotelInfo,
  },
];

function addMessage(type, text) {
  const message = document.createElement("p");
  message.className = `chat-message chat-${type}`;
  message.textContent = text;
  chatMessages.append(message);
  chatMessages.scrollTop = chatMessages.scrollHeight;
  return message;
}

function setChatOpen(open) {
  chatPanel.hidden = !open;
  chatOpen.hidden = open;
  chatOpen.setAttribute("aria-expanded", open);
  (open ? chatInput : chatOpen).focus();
}

async function askAssistant(messages) {
  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model: OPENAI_MODEL,
      messages,
      reasoning_effort: "none",
      max_completion_tokens: 500,
    }),
    signal: AbortSignal.timeout(30000),
  });
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error?.message || `Request failed with status ${response.status}`);
  }
  const reply = data.choices?.[0]?.message?.content;
  if (!reply) {
    throw new Error("The reply was empty");
  }
  return reply;
}

chatOpen.addEventListener("click", () => setChatOpen(true));
chat.querySelector(".chat-close").addEventListener("click", () => setChatOpen(false));
chatPanel.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setChatOpen(false);
});

chatForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const text = chatInput.value.trim();
  if (!text || chatSend.disabled) return;

  addMessage("user", text);
  chatInput.value = "";

  if (!OPENAI_API_KEY) {
    addMessage("error", "The assistant is not set up yet.");
    console.warn("Add your OpenAI API key to OPENAI_API_KEY in script.js.");
    return;
  }

  chatSend.disabled = true;
  const pending = addMessage("assistant", "Typing…");
  const question = { role: "user", content: text };

  try {
    const reply = await askAssistant([...chatHistory, question]);
    // Saved only on success, so a failed question is not sent again.
    chatHistory.push(question, { role: "assistant", content: reply });
    pending.textContent = reply;
  } catch (error) {
    console.error(error);
    pending.className = "chat-message chat-error";
    pending.textContent = "Sorry, I could not answer. Please try again.";
  }

  chatSend.disabled = false;
  chatMessages.scrollTop = chatMessages.scrollHeight;
});

chat.hidden = false;
