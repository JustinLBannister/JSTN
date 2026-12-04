type ArrowProps = { className?: string; direction?: "right" | "left" | "up-right" };

const paths = {
  right: "M3 10h13M11 5l5 5-5 5",
  left: "M17 10H4M9 5l-5 5 5 5",
  // Leaves the site (Link-Row, external links).
  "up-right": "M5 15L15 5M7 5h8v8",
};

// Arrow glyph from the design specimens (20x20, 2px stroke).
export default function Arrow({ className, direction = "right" }: ArrowProps) {
  return (
    <svg className={className} aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
      <path d={paths[direction]} />
    </svg>
  );
}
