import type { Metadata } from "next";
import Button from "@/components/atoms/Button/Button";
import StartProjectButton from "@/components/atoms/Start-Project-Button/Start-Project-Button";
import PageHero from "@/components/atoms/Page-Hero/Page-Hero";
import { PackageCardGrid } from "@/components/atoms/Package-Card/Package-Card";
import { StatList } from "@/components/atoms/Stat/Stat";
import Statement from "@/components/atoms/Statement/Statement";
import Testimonial from "@/components/atoms/Testimonial/Testimonial";
import ReadoutPanel from "@/components/molecules/Readout-Panel/Readout-Panel";
import Section from "@/components/molecules/Section/Section";
import StatusChips from "@/components/molecules/Status-Chips/Status-Chips";
import BrandGrid from "@/components/organisms/Brand-Grid/Brand-Grid";
import { brands, homePage, readout, stats, testimonial } from "@/lib/content/home";
import { packages } from "@/lib/content/services";
import { settings } from "@/lib/site";
import "./home.scss";

export const metadata: Metadata = {
  description: homePage.statement,
};

export default function HomePage() {
  return (
    <div className="jstn-home">
      <StatusChips
        layout="responsive"
        chips={[
          { tag: "Role", value: settings.role },
          { tag: "Availability", value: settings.availability },
          { tag: "Experience", value: settings.experience },
          { tag: "Local time", city: settings.city, timeZone: settings.timeZone },
        ]}
      />

      <div className="jstn-home__intro">
        <PageHero title={homePage.title} breakAfter={homePage.greeting} size="home" />
        <div className="jstn-home__lede">
          <Statement>{homePage.statement}</Statement>
          <div className="jstn-home__readout">
            <ReadoutPanel title={readout.title} status={settings.availabilityNote} rows={readout.rows} />
          </div>
        </div>
        <div className="jstn-home__cta">
          <p className="jstn-home__cta-text">{homePage.cta}</p>
          <div className="jstn-home__actions">
            <StartProjectButton />
            <Button href="#services" variant="outline">
              See the packages
            </Button>
          </div>
        </div>
      </div>

      <Section index="01" title="Results" id="results" gap="xl">
        <StatList stats={stats} />
        <BrandGrid brands={brands} />
        <Testimonial {...testimonial} />
      </Section>

      <Section index="02" title="Services" id="services" gap="lg">
        <PackageCardGrid packages={packages} />
      </Section>
    </div>
  );
}
