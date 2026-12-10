import { amenities } from "../data/hotel.js";

export default function Amenities() {
  return (
    <section id="amenities" className="section">
      <div className="container">
        <h2>Amenities</h2>
        <ul className="amenity-list">
          {amenities.map((amenity) => (
            <li key={amenity}>{amenity}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
