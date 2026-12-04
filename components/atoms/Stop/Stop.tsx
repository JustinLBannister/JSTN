import "./stop.scss";

type StopProps = { size?: "sm" | "md" | "lg"; className?: string };

export default function Stop({ size, className }: StopProps) {
  const classes = ["jstn-stop", size && `jstn-stop--${size}`, className].filter(Boolean).join(" ");
  return <span className={classes} aria-hidden="true" />;
}
