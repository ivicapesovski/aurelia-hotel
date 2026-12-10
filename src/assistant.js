import { about, amenities, contact, rooms } from "./data/hotel.js";

// Set in .env.local. The publishable key is safe in browser code; the OpenAI key
// stays in the Supabase function.
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

export const isConfigured = Boolean(SUPABASE_URL && SUPABASE_KEY);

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

const instructions =
  "You are the friendly assistant on the website of Aurelia Hotel. " +
  "Answer briefly, in plain text, using only the hotel information below. " +
  "If it does not cover the question, say you do not know and give the hotel's contact details. " +
  "You cannot make or confirm bookings, and online booking is not available yet.\n\n" +
  hotelInfo;

// The function takes a single text field, so the instructions and the recent
// conversation travel together with the new question.
function buildPrompt(history, question) {
  const conversation = history
    .slice(-6)
    .map(({ role, content }) => `${role === "user" ? "Guest" : "Assistant"}: ${content}`);
  return [instructions, "", "Conversation:", ...conversation, `Guest: ${question}`, "Assistant:"].join("\n");
}

export async function askAssistant(history, question) {
  const response = await fetch(`${SUPABASE_URL}/functions/v1/ask-openai`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      apikey: SUPABASE_KEY,
    },
    body: JSON.stringify({ question: buildPrompt(history, question) }),
    signal: AbortSignal.timeout(30000),
  });
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error || data.message || `Request failed with status ${response.status}`);
  }
  if (!data.answer) {
    throw new Error("The reply was empty");
  }
  return data.answer;
}
