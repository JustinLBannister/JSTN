import "./spec-row.scss";

export type Spec = { key: string; value: React.ReactNode };

export default function SpecRow({ specs, label }: { specs: Spec[]; label?: string }) {
  return (
    <dl className="jstn-spec-row" aria-label={label}>
      {specs.map((spec) => (
        <div key={spec.key} className="jstn-spec-row__cell">
          <dt className="jstn-spec-row__key">{spec.key}</dt>
          <dd className="jstn-spec-row__value">{spec.value}</dd>
        </div>
      ))}
    </dl>
  );
}
