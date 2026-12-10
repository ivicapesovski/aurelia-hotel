import { useState } from "react";
import { rooms } from "../data/hotel.js";
import ArrowButton from "./ArrowButton.jsx";

function Field({ id, label, wide, children }) {
  return (
    <div className={wide ? "field field-wide" : "field"}>
      <label htmlFor={id}>{label}</label>
      {children}
    </div>
  );
}

export default function BookingForm() {
  const [status, setStatus] = useState("");

  // The booking form is visual only: nothing is sent or stored.
  function handleSubmit(event) {
    event.preventDefault();
    setStatus("Online booking is not available yet.");
  }

  return (
    <section id="booking" className="section section-tinted">
      <div className="container narrow">
        <h2>Book a room</h2>
        <form className="booking-form" noValidate onSubmit={handleSubmit}>
          <Field id="full-name" label="Full name">
            <input id="full-name" name="full-name" type="text" autoComplete="name" />
          </Field>
          <Field id="email" label="Email address">
            <input id="email" name="email" type="email" autoComplete="email" />
          </Field>
          <Field id="phone" label="Phone number">
            <input id="phone" name="phone" type="tel" autoComplete="tel" />
          </Field>
          <Field id="guests" label="Number of guests">
            <select id="guests" name="guests" defaultValue="2">
              <option value="1">1</option>
              <option value="2">2</option>
            </select>
          </Field>
          <Field id="check-in" label="Check-in date">
            <input id="check-in" name="check-in" type="date" />
          </Field>
          <Field id="check-out" label="Check-out date">
            <input id="check-out" name="check-out" type="date" />
          </Field>
          <Field id="room-type" label="Room type" wide>
            <select id="room-type" name="room-type">
              {rooms.map((room) => (
                <option key={room.id} value={room.id}>{room.name}</option>
              ))}
            </select>
          </Field>
          <Field id="requests" label="Special requests (optional)" wide>
            <textarea id="requests" name="requests" rows={4} />
          </Field>
          <div className="field-wide">
            <ArrowButton type="submit">Send request</ArrowButton>
            <p className="form-status" role="status">{status}</p>
          </div>
        </form>
      </div>
    </section>
  );
}
