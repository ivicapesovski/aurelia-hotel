const links = ["About", "Rooms", "Amenities", "Booking", "Contact"];

export default function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="wordmark" href="#hero">Aurelia</a>
        <nav aria-label="Main">
          <ul className="nav-list">
            {links.map((label) => (
              <li key={label}>
                <a href={`#${label.toLowerCase()}`}>{label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
