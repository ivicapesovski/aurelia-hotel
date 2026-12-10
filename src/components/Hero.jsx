import ArrowButton from "./ArrowButton.jsx";

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="container">
        <h1>Welcome to Aurelia</h1>
        <p>A small, bright hotel where mornings are slow, rooms are quiet and the sun is always part of the view.</p>
        <ArrowButton href="#booking">Book a room</ArrowButton>
      </div>
    </section>
  );
}
