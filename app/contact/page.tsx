import type { Metadata } from "next";
import CardGrid from "@/components/atoms/Card-Grid/Card-Grid";
import { LinkRowList } from "@/components/atoms/Link-Row/Link-Row";
import LocalTime from "@/components/atoms/Local-Time/Local-Time";
import PageHero from "@/components/atoms/Page-Hero/Page-Hero";
import InfoCard from "@/components/molecules/Info-Card/Info-Card";
import Section from "@/components/molecules/Section/Section";
import SpecRow from "@/components/molecules/Spec-Row/Spec-Row";
import ContactForm from "@/components/organisms/Contact-Form/Contact-Form";
import InnerPage from "@/components/templates/Inner-Page/Inner-Page";
import { contactPage, nextSteps } from "@/lib/content/contact";
import { settings } from "@/lib/site";
import "./contact.scss";

export const metadata: Metadata = {
  title: "Contact",
  description: contactPage.intro,
};

export default function ContactPage() {
  return (
    <InnerPage
      index="05"
      title="Contact"
      note={contactPage.note}
      intro={
        <>
          <PageHero title="Let’s chat" />
          <SpecRow
            label="Contact details"
            specs={[
              { key: "Email", value: settings.email },
              { key: "Phone", value: settings.phone },
              { key: "Reply time", value: settings.replyTime },
              {
                key: "Local time",
                value: (
                  <>
                    {settings.city} <LocalTime timeZone={settings.timeZone} />
                  </>
                ),
              },
            ]}
          />
        </>
      }
    >
      <Section index="01" title="The brief" note="5 fields" id="brief" gap="lg">
        <div className="jstn-contact">
          <p className="jstn-contact__intro">{contactPage.intro}</p>
          <div className="jstn-contact__form">
            <ContactForm packageOptions={contactPage.packageOptions} />
          </div>
        </div>
      </Section>

      <Section index="02" title="What happens next" note="3 steps" gap="lg">
        <CardGrid>
          {nextSteps.map((step) => (
            <InfoCard key={step.title} {...step} />
          ))}
        </CardGrid>
      </Section>

      <Section index="03" title="Elsewhere" note="3 ways to reach me" gap="sm">
        <LinkRowList
          rows={[
            { href: `mailto:${settings.email}`, label: "Email", value: settings.email, note: "Best for project details" },
            { href: `tel:${settings.phone}`, label: "Phone", value: settings.phone, note: "Call or text" },
            { href: settings.linkedinUrl, label: "LinkedIn", value: settings.linkedinHandle, note: "Background and experience" },
          ]}
        />
      </Section>
    </InnerPage>
  );
}
