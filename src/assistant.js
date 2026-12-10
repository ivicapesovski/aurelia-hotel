import { about, amenities, contact, rooms } from "./data/hotel.js";

// Set in .env.local. It ends up in the browser code, so never deploy a real one.
export const OPENAI_API_KEY = import.meta.env.VITE_OPENAI_API_KEY;
const OPENAI_MODEL = "gpt-6-luna";

const hotelInfo = [
  "About us",
  ...about,
  "Rooms",
  ...rooms.map((room) => `${room.name}: ${room.description} €${room.price} per night.`),
  "Amenities",
  ...amenities,
  "Contact",
  ...contact.address,
  `Phone: ${contact.phone}`,
  `Email: ${contact.email}`,
].join("\n");

const systemMessage = {
  role: "system",
  content:
    "You are the friendly assistant on the website of Aurelia Hotel. " +
    "Answer briefly, in plain text, using only the hotel information below. " +
    "If it does not cover the question, say you do not know and give the hotel's contact details. " +
    "You cannot make or confirm bookings, and online booking is not available yet.\n\n" +
    hotelInfo,
};

export async function askAssistant(messages) {
  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model: OPENAI_MODEL,
      messages: [systemMessage, ...messages],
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
