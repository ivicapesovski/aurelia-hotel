// Arrow fill button, adapted from Hyperiux Vault: https://vault.hyperiux.com
// Renders a link when given an href, otherwise a button. The effect is in styles.css.

function Arrow({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24">
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  );
}

export default function ArrowButton({ children, className = "", ...props }) {
  const Tag = props.href ? "a" : "button";

  return (
    <Tag className={`arrow-button ${className}`} {...props}>
      <span>{children}</span>
      <span className="arrow-button-fill" aria-hidden="true" />
      <span className="arrow-button-label" aria-hidden="true">{children}</span>
      <span className="arrow-button-icon" aria-hidden="true">
        <Arrow className="arrow-in" />
        <Arrow className="arrow-out" />
      </span>
    </Tag>
  );
}
