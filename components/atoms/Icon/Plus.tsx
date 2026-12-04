// Plus that becomes a minus: the vertical bar carries its own class so CSS can scale it to zero.
export default function Plus({ className, verticalClassName }: { className?: string; verticalClassName?: string }) {
  return (
    <svg className={className} aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path className={verticalClassName} d="M8 2v12" />
      <path d="M2 8h12" />
    </svg>
  );
}
