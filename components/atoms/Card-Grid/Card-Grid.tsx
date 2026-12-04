import "./card-grid.scss";

// Renders a <ul>; children should be <li> cards.
type CardGridProps = { children: React.ReactNode; variant?: "wide" | "pairs"; label?: string };

export default function CardGrid({ children, variant, label }: CardGridProps) {
  return (
    <ul className={["jstn-card-grid", variant && `jstn-card-grid--${variant}`].filter(Boolean).join(" ")} aria-label={label}>
      {children}
    </ul>
  );
}
