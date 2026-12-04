import type { Metadata } from "next";
import Button from "@/components/atoms/Button/Button";
import Monogram from "@/components/molecules/Monogram/Monogram";
import Stop from "@/components/atoms/Stop/Stop";
import { TagList } from "@/components/atoms/Tag/Tag";
import TextLink from "@/components/atoms/Text-Link/Text-Link";
import ToggleGroup from "@/components/molecules/Toggle-Group/Toggle-Group";
import Wordmark from "@/components/molecules/Wordmark/Wordmark";
import PageStrip from "@/components/molecules/Page-Strip/Page-Strip";
import StatusChips from "@/components/molecules/Status-Chips/Status-Chips";
import { settings } from "@/lib/site";
import Statement from "@/components/atoms/Statement/Statement";
import CtaBand from "@/components/molecules/Cta-Band/Cta-Band";
import { OfferGrid } from "@/components/molecules/Offer-Card/Offer-Card";
import { PackageList } from "@/components/molecules/Package-Row/Package-Row";
import Section from "@/components/molecules/Section/Section";
import SpecRow from "@/components/molecules/Spec-Row/Spec-Row";
import { offers, packages, servicesPage } from "@/lib/content/services";
import Gallery from "@/components/molecules/Gallery/Gallery";
import PreviewPanel from "@/components/molecules/Preview-Panel/Preview-Panel";
import StepStrip from "@/components/molecules/Step-Strip/Step-Strip";
import Confirmation from "@/components/molecules/Confirmation/Confirmation";
import StartProjectButton from "@/components/atoms/Start-Project-Button/Start-Project-Button";
import "./styleguide.scss";

export const metadata: Metadata = {
  title: "Styleguide",
  robots: { index: false, follow: false },
};

// Specimens mirror reference/components/*.html.
export default function Styleguide() {
  return (
    <div className="jstn-styleguide">
      <h1 className="jstn-label jstn-label--muted">Styleguide · built components</h1>
      <p className="jstn-label jstn-label--muted">Header, menu, ruler and footer are live on this page.</p>

      <section className="jstn-styleguide__section" aria-labelledby="sg-brand">
        <h2 id="sg-brand" className="jstn-label jstn-label--muted">Wordmark · Monogram · Stop</h2>
        <div className="jstn-styleguide__row">
          <Wordmark />
          <Wordmark size="sm" />
          <Monogram />
        </div>
        <div className="jstn-styleguide__row jstn-styleguide__light">
          <Wordmark onLight />
          <Monogram onLight />
        </div>
        <div className="jstn-styleguide__row">
          <Stop size="sm" />
          <Stop size="md" />
          <Stop size="lg" />
        </div>
      </section>

      <section className="jstn-styleguide__section" aria-labelledby="sg-button">
        <h2 id="sg-button" className="jstn-label jstn-label--muted">Button</h2>
        <div className="jstn-styleguide__row">
          <Button href="#">Start a project</Button>
          <Button href="#" variant="outline">See the packages</Button>
          <Button href="#" size="sm">Let&rsquo;s talk</Button>
        </div>
        <Button href="#" block>Start a project</Button>
      </section>

      <section className="jstn-styleguide__section" aria-labelledby="sg-link">
        <h2 id="sg-link" className="jstn-label jstn-label--muted">Text-Link</h2>
        <div className="jstn-styleguide__row">
          <TextLink href="#">Learn more</TextLink>
          <TextLink href="#" back>All projects</TextLink>
        </div>
      </section>

      <section className="jstn-styleguide__section" aria-labelledby="sg-tag">
        <h2 id="sg-tag" className="jstn-label jstn-label--muted">Tag</h2>
        <TagList label="Example tags" items={["WordPress CMS", "Fully responsive", "Google Analytics", "Coca-Cola", "UI/UX"]} />
      </section>

      <section className="jstn-styleguide__section" aria-labelledby="sg-toggle">
        <h2 id="sg-toggle" className="jstn-label jstn-label--muted">Toggle-Group</h2>
        <ToggleGroup
          label="Sort brands"
          options={[
            { value: "category", label: "By category" },
            { value: "az", label: "A to Z" },
          ]}
        />
      </section>

      <section className="jstn-styleguide__section" aria-labelledby="sg-strip">
        <h2 id="sg-strip" className="jstn-label jstn-label--muted">Page-Strip</h2>
        <PageStrip index="04" title="Projects" note="Selected work" status={settings.availabilityNote} />
        <PageStrip
          index="04"
          title="Projects"
          crumb="Cox Communications"
          note="Project 01 of 02"
          back={{ href: "/projects", label: "All projects", shortLabel: "All" }}
        />
      </section>

      <section className="jstn-styleguide__section" aria-labelledby="sg-chips">
        <h2 id="sg-chips" className="jstn-label jstn-label--muted">Status-Chips</h2>
        <StatusChips
          chips={[
            { tag: "Role", value: settings.role },
            { tag: "Availability", value: settings.availability },
            { tag: "Experience", value: settings.experience },
            { tag: "Local time", city: settings.city, timeZone: settings.timeZone },
          ]}
        />
        <StatusChips
          layout="grid"
          chips={[
            { tag: "Availability", value: settings.availability },
            { tag: "Local time", city: settings.city, timeZone: settings.timeZone },
          ]}
        />
      </section>

      <Section index="01" title="Section · Section-Header" note="Fig. 01 · Note">
        <Statement>{servicesPage.statement}</Statement>
        <SpecRow specs={servicesPage.specs} label="Example specs" />
      </Section>

      <Section index="02" title="Package-Row" note="One of four" gap="sm">
        <PackageList packages={packages.slice(0, 1)} />
      </Section>

      <Section index="03" title="Offer-Card" note="Ongoing support" gap="lg">
        <OfferGrid offers={offers} />
      </Section>

      <Section index="04" title="Step-Strip · Preview-Panel" note="Projects list" gap="lg">
        <StepStrip />
        <PreviewPanel caption="Fig. 01 · iPad remote" headline="Retail 3.0 Store Experience." note="3 projects inside" />
      </Section>

      <Section index="05" title="Gallery" note="--cols-4" gap="lg">
        <Gallery name="Discover Cox App" layout="tall" shots={[{ label: "App home" }, { label: "Products" }, { label: "Contour TV" }, { label: "Contour TV · two" }]} />
      </Section>

      <Section index="06" title="Start a project · Confirmation" note="Shown after a successful send" gap="lg">
        <StartProjectButton>Open the modal</StartProjectButton>
        <Confirmation
          text="I’ll read your brief and get back to you within 24 hours. A copy is on its way to your inbox."
          rows={[
            { key: "Project", value: "[PROJECT NAME]" },
            { key: "Initial consultation", value: "$125.00" },
            { key: "Reply", value: "Within 24 hours" },
          ]}
        />
      </Section>

      <CtaBand />
    </div>
  );
}
