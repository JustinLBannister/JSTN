import type { Metadata } from "next";
import Button from "@/components/atoms/Button/Button";
import PageHero from "@/components/atoms/Page-Hero/Page-Hero";
import Statement from "@/components/atoms/Statement/Statement";
import CtaBand from "@/components/molecules/Cta-Band/Cta-Band";
import { OfferGrid } from "@/components/molecules/Offer-Card/Offer-Card";
import { PackageList } from "@/components/molecules/Package-Row/Package-Row";
import Section from "@/components/molecules/Section/Section";
import SpecRow from "@/components/molecules/Spec-Row/Spec-Row";
import InnerPage, { IntroAction } from "@/components/templates/Inner-Page/Inner-Page";
import { offers, packages, servicesPage } from "@/lib/content/services";

export const metadata: Metadata = {
  title: "Services",
  description: servicesPage.statement,
};

export default function ServicesPage() {
  return (
    <InnerPage
      index="03"
      title="Services"
      note={servicesPage.note}
      intro={
        <>
          <PageHero title="Have a project" mark="?" />
          <SpecRow specs={servicesPage.specs} label="Rates" />
          <Statement>{servicesPage.statement}</Statement>
          {/* TODO(step 9): opens the Start a project modal. */}
          <IntroAction>
            <Button href="/contact">Start a project</Button>
          </IntroAction>
        </>
      }
    >
      <Section index="01" title="What are you looking for?" note={`${packages.length} packages`} gap="sm" id="packages">
        <PackageList packages={packages} />
      </Section>

      <Section index="02" title="Ongoing support" note="After launch" gap="lg" id="ongoing">
        <OfferGrid offers={offers} />
      </Section>

      <Section index="03" title="The fine print" note="Applies to every package" id="fine-print">
        <p className="jstn-prose">{servicesPage.finePrint}</p>
      </Section>

      <CtaBand />
    </InnerPage>
  );
}
