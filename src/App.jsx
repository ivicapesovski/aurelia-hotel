import { useEffect } from "react";
import Header from "./components/Header.jsx";
import Carousel from "./components/Carousel.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Rooms from "./components/Rooms.jsx";
import Amenities from "./components/Amenities.jsx";
import BookingForm from "./components/BookingForm.jsx";
import Footer from "./components/Footer.jsx";
import Chat from "./components/Chat.jsx";

export default function App() {
  // The sections do not exist yet when the browser first looks for a #link target.
  useEffect(() => {
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Carousel />
        <Hero />
        <About />
        <Rooms />
        <Amenities />
        <BookingForm />
      </main>
      <Footer />
      <Chat />
    </>
  );
}
