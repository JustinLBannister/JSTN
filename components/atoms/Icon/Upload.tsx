// Upload arrow from the File-Drop specimen (20x20, 2px stroke).
export default function Upload({ className }: { className?: string }) {
  return (
    <svg className={className} aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M10 14V3M5 8l5-5 5 5M3 17h14" />
    </svg>
  );
}
