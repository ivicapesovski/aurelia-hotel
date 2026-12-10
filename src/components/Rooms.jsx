import { rooms } from "../data/hotel.js";

export default function Rooms() {
  return (
    <section id="rooms" className="section section-tinted">
      <div className="container narrow">
        <h2>Our room</h2>
        {rooms.map((room) => (
          <article key={room.id} className="room-card">
            <div className="room-art" aria-hidden="true" />
            <div className="room-body">
              <h3>{room.name}</h3>
              <p>{room.description}</p>
              <p className="price">
                <strong>&euro;{room.price}</strong> per night
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
