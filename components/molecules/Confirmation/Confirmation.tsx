import Button from "@/components/atoms/Button/Button";
import Stop from "@/components/atoms/Stop/Stop";
import "./confirmation.scss";

type ConfirmationProps = { text: string; rows: { key: string; value: string }[] };

// What the visitor sees once the brief is sent: a line of text, a summary and two ways onward.
// The eyebrow and title sit in the Modal head.
export default function Confirmation({ text, rows }: ConfirmationProps) {
  return (
    <div className="jstn-confirmation" role="status">
      <p className="jstn-confirmation__text">{text}</p>
      <dl className="jstn-confirmation__rows">
        {rows.map((row) => (
          <div key={row.key} className="jstn-confirmation__row">
            <dt className="jstn-confirmation__key">{row.key}</dt>
            <dd className="jstn-confirmation__value">{row.value}</dd>
          </div>
        ))}
      </dl>
      <div className="jstn-confirmation__actions">
        <Button href="/services">Back to services</Button>
        <Button href="/projects" variant="outline">
          See the projects
        </Button>
      </div>
    </div>
  );
}

export function ConfirmationEyebrow() {
  return (
    <span className="jstn-confirmation__eyebrow">
      <Stop size="sm" />
      <span>Brief received</span>
    </span>
  );
}
