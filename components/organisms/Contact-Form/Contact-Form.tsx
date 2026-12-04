"use client";

import { useState } from "react";
import Button from "@/components/atoms/Button/Button";
import Field from "@/components/atoms/Field/Field";
import ToggleGroup from "@/components/molecules/Toggle-Group/Toggle-Group";
import "./contact-form.scss";

type ContactFormProps = { packageOptions: { value: string; label: string }[] };

// The Contact brief: four fields and an optional package choice.
// TODO(step 9): submission is not wired up yet; it waits on Justin's choice of form handler (docs/Open-Questions.md).
export default function ContactForm({ packageOptions }: ContactFormProps) {
  const [pkg, setPkg] = useState("");
  return (
    <form className="jstn-contact-form" onSubmit={(event) => event.preventDefault()}>
      <Field id="name" label="01 · Your name" required placeholder="First Last" autoComplete="name" />
      <Field id="phone" label="02 · Contact number" required type="tel" autoComplete="tel" />
      <Field id="email" label="03 · Email address" required type="email" autoComplete="email" />
      <Field id="message" label="04 · Brief message" required multiline />
      <div className="jstn-contact-form__group">
        <div className="jstn-contact-form__head">
          <span aria-hidden="true">05 · Package</span>
          <span className="jstn-contact-form__flag">Optional</span>
        </div>
        <ToggleGroup label="05 · Package" options={packageOptions} value={pkg} onChange={setPkg} />
        <input type="hidden" name="package" value={pkg} />
      </div>
      <div className="jstn-contact-form__submit">
        <Button type="submit">Start a project</Button>
      </div>
    </form>
  );
}
