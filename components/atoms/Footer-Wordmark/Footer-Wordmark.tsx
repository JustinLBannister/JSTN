import "./footer-wordmark.scss";

const letters = [
  { char: "J" },
  { char: "U", ghost: true },
  { char: "S" },
  { char: "T" },
  { char: "I", ghost: true },
  { char: "N" },
];

// Decorative: hidden from assistive tech.
export default function FooterWordmark() {
  return (
    <div className="jstn-footer-wordmark" aria-hidden="true">
      <div className="jstn-footer-wordmark__word">
        {letters.map(({ char, ghost }) => (
          <span
            key={char}
            className={["jstn-footer-wordmark__letter", ghost && "jstn-footer-wordmark__letter--ghost"]
              .filter(Boolean)
              .join(" ")}
          >
            {char}
          </span>
        ))}
      </div>
    </div>
  );
}
