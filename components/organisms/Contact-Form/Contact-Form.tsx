"use client";

import { useState } from "react";
import FormAlert from "@/components/atoms/Form-Alert/Form-Alert";
import Button from "@/components/atoms/Button/Button";
import Field from "@/components/atoms/Field/Field";
import ToggleGroup from "@/components/molecules/Toggle-Group/Toggle-Group";
import { submitContact } from "@/lib/forms";
import { settings } from "@/lib/site";
import "./contact-form.scss";

type ContactFormProps = { packageOptions: { value: string; label: string }[] };

// The Contact brief: four fields and an optional package choice.
// Submission goes through lib/forms.ts, which posts to Gravity Forms once the plugin is set up (step 10).
// Required fields use the browser's own validation.
export default function ContactForm({ packageOptions }: ContactFormProps) {
  const [pkg, setPkg] = useState("");
  const [notice, setNotice] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = await submitContact(new FormData(event.currentTarget));
    setNotice(
      result.ok
        ? ""
        : result.reason === "not-connected"
          ? `This form isn’t connected yet. Email ${settings.email} in the meantime.`
          : "Something went wrong sending this. Please try again.",
    );
  }

  return (
    <form className="jstn-contact-form" onSubmit={onSubmit}>
      {notice && <FormAlert>{notice}</FormAlert>}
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
