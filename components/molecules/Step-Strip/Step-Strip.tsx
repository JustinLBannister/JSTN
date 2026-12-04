import "./step-strip.scss";

const defaultSteps = ["Brief", "Build", "Launch"];

export default function StepStrip({ steps = defaultSteps, className }: { steps?: string[]; className?: string }) {
  return (
    <ol className={["jstn-step-strip", className].filter(Boolean).join(" ")} aria-label="Process">
      {steps.map((step, i) => (
        <li key={step} className="jstn-step-strip__step">
          <span className="jstn-step-strip__index">{String(i + 1).padStart(2, "0")}</span>
          <span className="jstn-step-strip__name">{step}</span>
        </li>
      ))}
    </ol>
  );
}
