import Stop from "@/components/atoms/Stop/Stop";
import "./wordmark.scss";

type WordmarkProps = { size?: "sm"; onLight?: boolean; className?: string };

// Typeset version. A drawn vector exists in public/brand; which to use is open (docs/Open-Questions.md #13).
export default function Wordmark({ size, onLight, className }: WordmarkProps) {
  const classes = ["wordmark", size && `wordmark--${size}`, onLight && "wordmark--on-light", className]
    .filter(Boolean)
    .join(" ");
  return (
    <span className={classes} role="img" aria-label="JSTN">
      <span className="wordmark__text" aria-hidden="true">JSTN</span>
      <Stop className="wordmark__stop" />
    </span>
  );
}
