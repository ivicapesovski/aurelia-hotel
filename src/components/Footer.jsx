import { contact } from "../data/hotel.js";

export default function Footer() {
  const [name, street, city] = contact.address;

  return (
    <footer id="contact" className="site-footer">
      <div className="container">
        <h2>Contact</h2>
        <address>
          <p>{name}<br />{street}<br />{city}</p>
          <p>
            Phone: <a href={`tel:${contact.phone.replaceAll(" ", "")}`}>{contact.phone}</a><br />
            Email: <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </p>
        </address>
      </div>
    </footer>
  );
}
