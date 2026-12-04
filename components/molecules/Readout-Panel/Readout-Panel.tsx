import Stop from "@/components/atoms/Stop/Stop";
import "./readout-panel.scss";

type ReadoutPanelProps = { title: string; status: string; rows: { key: string; value: string }[] };

// Bordered mono panel: a head line with a status, then key/value rows.
export default function ReadoutPanel({ title, status, rows }: ReadoutPanelProps) {
  return (
    <div className="jstn-readout-panel">
      <div className="jstn-readout-panel__head">
        <p className="jstn-readout-panel__title">{title}</p>
        <p className="jstn-readout-panel__status">
          <Stop size="sm" />
          <span>{status}</span>
        </p>
      </div>
      <dl className="jstn-readout-panel__rows">
        {rows.map((row) => (
          <div key={row.key} className="jstn-readout-panel__row">
            <dt className="jstn-readout-panel__key">{row.key}</dt>
            <dd className="jstn-readout-panel__value">{row.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
