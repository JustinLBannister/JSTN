// Dropdown chevron from the nav specimens (12x12, 1.5px stroke).
export default function Chevron({ className }: { className?: string }) {
  return (
    <svg className={className} aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M2.5 4.5L6 8l3.5-3.5" />
    </svg>
  );
}
