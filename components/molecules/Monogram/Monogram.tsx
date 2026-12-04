import Stop from "@/components/atoms/Stop/Stop";
import "./monogram.scss";

type MonogramProps = { onLight?: boolean; className?: string };

export default function Monogram({ onLight, className }: MonogramProps) {
  const classes = ["monogram", onLight && "monogram--on-light", className].filter(Boolean).join(" ");
  return (
    <span className={classes} role="img" aria-label="J monogram">
      <span className="monogram__letter" aria-hidden="true">J</span>
      <Stop className="monogram__stop" />
    </span>
  );
}
