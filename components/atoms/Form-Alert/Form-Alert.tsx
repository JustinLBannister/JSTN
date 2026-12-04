import { forwardRef } from "react";
import "./form-alert.scss";

// Summary of what is wrong with a form, announced as an alert. Focusable so the form can move focus to it.
const FormAlert = forwardRef<HTMLDivElement, { children: React.ReactNode }>(function FormAlert({ children }, ref) {
  return (
    <div className="jstn-form-alert" role="alert" tabIndex={-1} ref={ref}>
      <span className="jstn-form-alert__stop" aria-hidden="true" />
      <p className="jstn-form-alert__text">{children}</p>
    </div>
  );
});

export default FormAlert;
