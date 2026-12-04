import Stop from "@/components/atoms/Stop/Stop";
import "./wordmark.scss";

type WordmarkProps = {
  size?: "sm";
  onLight?: boolean;
  className?: string;
  /** Play the intro (docs/Motion.md): JUSTIN holds, U and I fade, J S T N close up, the stop fades in. */
  intro?: boolean;
};

// Typeset version. A drawn vector exists in public/brand; which to use is open (docs/Open-Questions.md #13).
export default function Wordmark({ size, onLight, className, intro }: WordmarkProps) {
  const classes = ["jstn-wordmark", size && `jstn-wordmark--${size}`, onLight && "jstn-wordmark--on-light", intro && "jstn-wordmark--intro", className]
    .filter(Boolean)
    .join(" ");
  return (
    <span className={classes} role="img" aria-label="JSTN">
      <span className="jstn-wordmark__text" aria-hidden="true">
        {intro ? (
          <>
            J<span className="jstn-wordmark__ghost">U</span>ST<span className="jstn-wordmark__ghost">I</span>N
          </>
        ) : (
          "JSTN"
        )}
      </span>
      <Stop className="jstn-wordmark__stop" />
    </span>
  );
}
