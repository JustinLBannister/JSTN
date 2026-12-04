import "./checkbox.scss";

type CheckboxProps = { id: string; label: React.ReactNode; required?: boolean; invalid?: boolean; describedBy?: string };

// A 22px native checkbox with its label; the tick uses the accent.
export default function Checkbox({ id, label, required, invalid, describedBy }: CheckboxProps) {
  return (
    <div className="jstn-checkbox">
      <input
        className="jstn-checkbox__input"
        id={id}
        name={id}
        type="checkbox"
        required={required}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
      />
      <label className="jstn-checkbox__label" htmlFor={id}>
        {label}
      </label>
    </div>
  );
}
