// Close cross from the design specimens (20x20, 2px stroke).
export default function Close({ className }: { className?: string }) {
  return (
    <svg className={className} aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4 4l12 12M16 4L4 16" />
    </svg>
  );
}
