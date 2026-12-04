import "./preview-panel.scss";

type PreviewPanelProps = { caption: string; headline: string; note?: string; size?: string; className?: string };

// Decorative stand-in until real screenshots exist (Open-Questions #6). The headline repeats
// what the case study already says, so it is hidden from assistive tech.
export default function PreviewPanel({ caption, headline, note, size = "1440 × 900", className }: PreviewPanelProps) {
  return (
    <div className={["jstn-preview-panel", className].filter(Boolean).join(" ")}>
      <p className="jstn-preview-panel__caption">
        <span>{caption}</span>
        <span className="jstn-preview-panel__size">{size}</span>
      </p>
      <p className="jstn-preview-panel__headline" aria-hidden="true">
        {headline}
      </p>
      {note && <p className="jstn-preview-panel__note">{note}</p>}
    </div>
  );
}
