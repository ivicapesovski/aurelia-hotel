import { about } from "../data/hotel.js";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container narrow">
        <h2>About us</h2>
        {about.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </section>
  );
}
