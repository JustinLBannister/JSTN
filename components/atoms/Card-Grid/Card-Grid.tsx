import "./card-grid.scss";

// Renders a <ul>; children should be <li> cards.
export default function CardGrid({ children, wide, label }: { children: React.ReactNode; wide?: boolean; label?: string }) {
  return (
    <ul className={["jstn-card-grid", wide && "jstn-card-grid--wide"].filter(Boolean).join(" ")} aria-label={label}>
      {children}
    </ul>
  );
}
