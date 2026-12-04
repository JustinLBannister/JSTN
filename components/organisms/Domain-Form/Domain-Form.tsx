"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Button from "@/components/atoms/Button/Button";
import Field from "@/components/atoms/Field/Field";
import FormAlert from "@/components/atoms/Form-Alert/Form-Alert";
import PriceRow from "@/components/atoms/Price-Row/Price-Row";
import ToggleGroup from "@/components/molecules/Toggle-Group/Toggle-Group";
import { type DomainListing, formatPrice } from "@/lib/content/domains";
import { submitDomainPurchase } from "@/lib/forms";
import { settings } from "@/lib/site";
import "./domain-form.scss";

type DomainFormProps = { domains: DomainListing[] };

// Domain purchase request: contact fields, a domain choice and the running total.
// Submission goes through lib/forms.ts (Gravity Forms, step 10); success moves to the purchase-complete page.
export default function DomainForm({ domains }: DomainFormProps) {
  const router = useRouter();
  const [domain, setDomain] = useState("");
  const [domainError, setDomainError] = useState("");
  const [notice, setNotice] = useState("");
  const alertRef = useRef<HTMLDivElement>(null);
  const total = domains.find((d) => d.name === domain)?.price ?? 0;

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!domain) {
      setDomainError("Choose a domain.");
      return;
    }
    const result = await submitDomainPurchase(new FormData(event.currentTarget));
    if (result.ok) {
      router.push("/domains/domain-purchase-complete");
      return;
    }
    setNotice(
      result.reason === "not-connected"
        ? `This form isn’t connected yet. Email ${settings.email} about the domain in the meantime.`
        : "Something went wrong sending this. Please try again.",
    );
    requestAnimationFrame(() => alertRef.current?.focus());
  }

  return (
    <form className="jstn-domain-form" onSubmit={onSubmit}>
      {notice && <FormAlert ref={alertRef}>{notice}</FormAlert>}
      <div className="jstn-domain-form__pair">
        <Field id="domain-first" label="01 · First name" required autoComplete="given-name" />
        <Field id="domain-last" label="02 · Last name" required autoComplete="family-name" />
      </div>
      <Field id="domain-phone" label="03 · Contact number" required type="tel" autoComplete="tel" />
      <Field id="domain-email" label="04 · Email address" required type="email" autoComplete="email" />
      <Field id="domain-message" label="05 · Brief message" multiline rows={4} />
      <div className={["jstn-domain-form__group", domainError && "jstn-domain-form__group--invalid"].filter(Boolean).join(" ")}>
        <div className="jstn-domain-form__head">
          <span aria-hidden="true">06 · Domain/s available</span>
          <span className="jstn-domain-form__flag">Required</span>
        </div>
        <ToggleGroup
          label="06 · Domain/s available"
          options={domains.map((d) => ({ value: d.name, label: `${d.name} · ${formatPrice(d.price)}` }))}
          value={domain}
          onChange={(value) => {
            setDomain(value);
            setDomainError("");
          }}
        />
        <input type="hidden" name="domain" value={domain} />
        {domainError && (
          <p className="jstn-domain-form__error" role="alert">
            {domainError}
          </p>
        )}
      </div>
      <PriceRow label="Total" amount={formatPrice(total)} />
      <div className="jstn-domain-form__submit">
        <Button type="submit">Hit submit</Button>
      </div>
    </form>
  );
}
