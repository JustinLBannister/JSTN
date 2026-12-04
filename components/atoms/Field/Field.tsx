import "./field.scss";

type FieldProps = {
  id: string;
  /** Shown as "01 · Your name". */
  label: string;
  required?: boolean;
  type?: "text" | "email" | "tel" | "url";
  multiline?: boolean;
  rows?: number;
  placeholder?: string;
  autoComplete?: string;
  /** Error message; marks the field invalid. */
  error?: string;
  /** Span both columns of a two-column form. */
  wide?: boolean;
};

// A labelled input or textarea with a Required / Optional flag.
export default function Field({ id, label, required, type = "text", multiline, rows = 5, placeholder, autoComplete, error, wide }: FieldProps) {
  const errorId = `${id}-error`;
  const shared = {
    id,
    name: id,
    className: "jstn-field__control",
    required,
    placeholder,
    autoComplete,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? errorId : undefined,
  };
  return (
    <div className={["jstn-field", multiline && "jstn-field--textarea", error && "jstn-field--invalid", wide && "jstn-field--wide"].filter(Boolean).join(" ")}>
      <div className="jstn-field__head">
        <label className="jstn-field__label" htmlFor={id}>
          {label}
        </label>
        <span className="jstn-field__flag">{required ? "Required" : "Optional"}</span>
      </div>
      {multiline ? <textarea rows={rows} {...shared} /> : <input type={type} {...shared} />}
      {error && (
        <p className="jstn-field__error" id={errorId}>
          {error}
        </p>
      )}
    </div>
  );
}
