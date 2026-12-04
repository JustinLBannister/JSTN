"use client";

import { useEffect, useRef, useState } from "react";
import Button from "@/components/atoms/Button/Button";
import Checkbox from "@/components/atoms/Checkbox/Checkbox";
import Field from "@/components/atoms/Field/Field";
import FileDrop from "@/components/atoms/File-Drop/File-Drop";
import FormAlert from "@/components/atoms/Form-Alert/Form-Alert";
import PriceRow from "@/components/atoms/Price-Row/Price-Row";
import TextLink from "@/components/atoms/Text-Link/Text-Link";
import Confirmation, { ConfirmationEyebrow } from "@/components/molecules/Confirmation/Confirmation";
import Modal from "@/components/organisms/Modal/Modal";
import { START_PROJECT_EVENT, submitStartProject } from "@/lib/forms";
import { settings } from "@/lib/site";
import "./start-project.scss";

type Errors = Partial<Record<"first" | "last" | "phone" | "email" | "project" | "agree", string>>;

const messages: Required<Errors> = {
  first: "Enter your first name.",
  last: "Enter your last name.",
  phone: "Enter a contact number.",
  email: "Enter a full email address, like name@example.com.",
  project: "Enter a project name.",
  agree: "Tick the box to agree to the terms.",
};

function validate(data: FormData): Errors {
  const errors: Errors = {};
  for (const key of ["first", "last", "phone", "project"] as const) {
    if (!String(data.get(`sap-${key}`) ?? "").trim()) errors[key] = messages[key];
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(data.get("sap-email") ?? ""))) errors.email = messages.email;
  if (!data.get("sap-agree")) errors.agree = messages.agree;
  return errors;
}

// The Start a project modal, mounted once in the layout and opened by any StartProjectButton.
export default function StartProject() {
  const [open, setOpen] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [notice, setNotice] = useState("");
  const [sent, setSent] = useState<string | null>(null);
  const alertRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const show = () => {
      setErrors({});
      setNotice("");
      setSent(null);
      setOpen(true);
    };
    window.addEventListener(START_PROJECT_EVENT, show);
    return () => window.removeEventListener(START_PROJECT_EVENT, show);
  }, []);

  useEffect(() => {
    if (notice || Object.keys(errors).length) alertRef.current?.focus();
  }, [errors, notice]);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const found = validate(data);
    setErrors(found);
    setNotice("");
    if (Object.keys(found).length) return;
    const result = await submitStartProject(data);
    if (result.ok) setSent(String(data.get("sap-project")));
    else
      setNotice(
        result.reason === "not-connected"
          ? `This form isn’t connected yet. Email ${settings.email} in the meantime.`
          : "Something went wrong sending this. Please try again.",
      );
  }

  const count = Object.keys(errors).length;

  if (sent !== null) {
    return (
      <Modal open={open} onClose={() => setOpen(false)} size="narrow" eyebrow={<ConfirmationEyebrow />} title="Thanks. It’s in">
        <Confirmation
          text="I’ll read your brief and get back to you within 24 hours. A copy is on its way to your inbox."
          rows={[
            { key: "Project", value: sent },
            { key: "Initial consultation", value: "$125.00" },
            { key: "Reply", value: settings.replyTime },
          ]}
        />
      </Modal>
    );
  }

  return (
    <Modal open={open} onClose={() => setOpen(false)} eyebrow="Project brief · 12 fields" title="Start a project">
      <div className="jstn-start-project">
        {(count > 0 || notice) && (
          <FormAlert ref={alertRef}>
            {notice || `${count} ${count === 1 ? "field needs" : "fields need"} attention before this can be sent.`}
          </FormAlert>
        )}
        <form className="jstn-start-project__form" noValidate onSubmit={onSubmit}>
          <Field id="sap-first" label="First name" required autoComplete="given-name" error={errors.first} />
          <Field id="sap-last" label="Last name" required autoComplete="family-name" error={errors.last} />
          <Field id="sap-phone" label="Contact number" required type="tel" placeholder="(201) 555-0123" autoComplete="tel" error={errors.phone} />
          <Field id="sap-email" label="Email address" required type="email" autoComplete="email" error={errors.email} />
          <Field id="sap-project" label="Project name" required error={errors.project} />
          <Field id="sap-url" label="Desired URL" />
          <Field id="sap-description" label="Brief description of project" multiline rows={4} wide />
          <div className="jstn-start-project__wide">
            <FileDrop id="sap-brief" label="Upload your project brief" />
          </div>
          <Field id="sap-code" label="Discount code" />
          <PriceRow label="Initial consultation charge" amount="$125.00" />
          <div className="jstn-start-project__terms">
            <Checkbox
              id="sap-agree"
              label="I have read and agreed to the terms"
              required
              invalid={Boolean(errors.agree)}
              describedBy={errors.agree ? "sap-agree-error" : undefined}
            />
            <TextLink href="/terms">See terms &amp; conditions</TextLink>
          </div>
          {errors.agree && (
            <p className="jstn-start-project__error" id="sap-agree-error">
              {errors.agree}
            </p>
          )}
          <div className="jstn-start-project__submit">
            <Button type="submit">Hit submit</Button>
          </div>
        </form>
      </div>
    </Modal>
  );
}
