import { useEffect, useRef, useState } from "react";
import { askAssistant, OPENAI_API_KEY } from "../assistant.js";

const greeting = {
  type: "assistant",
  text: "Hello! I am Aurelia's AI assistant. Ask me about the room, amenities or location.",
};

export default function Chat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([greeting]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const history = useRef([]);
  const wasOpen = useRef(false);
  const inputRef = useRef(null);
  const openRef = useRef(null);
  const logRef = useRef(null);

  // Moves focus when the panel opens or closes, but not on page load.
  useEffect(() => {
    if (open === wasOpen.current) return;
    wasOpen.current = open;
    (open ? inputRef : openRef).current.focus();
  }, [open]);

  useEffect(() => {
    logRef.current.scrollTop = logRef.current.scrollHeight;
  }, [messages, open]);

  const add = (...added) => setMessages((list) => [...list, ...added]);
  const replaceLast = (message) => setMessages((list) => [...list.slice(0, -1), message]);

  async function handleSubmit(event) {
    event.preventDefault();
    const text = input.trim();
    if (!text || busy) return;

    const userMessage = { type: "user", text };
    setInput("");

    if (!OPENAI_API_KEY) {
      add(userMessage, { type: "error", text: "The assistant is not set up yet." });
      console.warn("Add your OpenAI API key as VITE_OPENAI_API_KEY in .env.local.");
      return;
    }

    setBusy(true);
    add(userMessage, { type: "assistant", text: "Typing…" });
    const question = { role: "user", content: text };

    try {
      const reply = await askAssistant([...history.current, question]);
      // Saved only on success, so a failed question is not sent again.
      history.current.push(question, { role: "assistant", content: reply });
      replaceLast({ type: "assistant", text: reply });
    } catch (error) {
      console.error(error);
      replaceLast({ type: "error", text: "Sorry, I could not answer. Please try again." });
    }

    setBusy(false);
  }

  return (
    <div className="chat">
      <section
        id="chat-panel"
        className="chat-panel"
        aria-labelledby="chat-title"
        hidden={!open}
        onKeyDown={(event) => event.key === "Escape" && setOpen(false)}
      >
        <div className="chat-header">
          <h2 id="chat-title">Ask Aurelia</h2>
          <button className="chat-close" type="button" aria-label="Close chat" onClick={() => setOpen(false)}>
            &times;
          </button>
        </div>
        <div className="chat-messages" role="log" aria-label="Conversation" tabIndex={0} ref={logRef}>
          {messages.map((message, i) => (
            <p key={i} className={`chat-message chat-${message.type}`}>{message.text}</p>
          ))}
        </div>
        <form className="chat-form" onSubmit={handleSubmit}>
          <label className="visually-hidden" htmlFor="chat-input">Your message</label>
          <input
            id="chat-input"
            type="text"
            placeholder="Type your question"
            autoComplete="off"
            maxLength={500}
            ref={inputRef}
            value={input}
            onChange={(event) => setInput(event.target.value)}
          />
          <button className="chat-send" type="submit" disabled={busy}>Send</button>
        </form>
        <p className="chat-note">AI answers can be wrong. Messages are sent to OpenAI.</p>
      </section>
      <button
        className="chat-open"
        type="button"
        aria-expanded={open}
        aria-controls="chat-panel"
        hidden={open}
        ref={openRef}
        onClick={() => setOpen(true)}
      >
        Chat with us
      </button>
    </div>
  );
}
