import type { Metadata } from "next";
import Button from "@/components/atoms/Button/Button";
import CardGrid from "@/components/atoms/Card-Grid/Card-Grid";
import PageHero from "@/components/atoms/Page-Hero/Page-Hero";
import Statement from "@/components/atoms/Statement/Statement";
import CtaBand from "@/components/molecules/Cta-Band/Cta-Band";
import Feature from "@/components/molecules/Feature/Feature";
import Figure from "@/components/molecules/Figure/Figure";
import InfoCard from "@/components/molecules/Info-Card/Info-Card";
import Section from "@/components/molecules/Section/Section";
import SpecRow from "@/components/molecules/Spec-Row/Spec-Row";
import { Timeline } from "@/components/molecules/Timeline-Row/Timeline-Row";
import InnerPage from "@/components/templates/Inner-Page/Inner-Page";
import { philanthropyPage, recipients, story } from "@/lib/content/philanthropy";

export const metadata: Metadata = {
  title: "Philanthropy",
  description: philanthropyPage.statement,
};

export default function PhilanthropyPage() {
  const { foundation } = philanthropyPage;
  return (
    <InnerPage
      index="02"
      title="Philanthropy"
      note={philanthropyPage.note}
      status={philanthropyPage.status}
      intro={
        <>
          <PageHero title="Giving back" />
          <SpecRow specs={philanthropyPage.specs} label="The foundation at a glance" />
          <Statement>{philanthropyPage.statement}</Statement>
        </>
      }
    >
      <Section index="01" title="The foundation" note="Fig. 01" gap="xl" id="foundation">
        <Feature
          media={<Figure label={foundation.figureLabel} note="[Photo]" ratio="4:3" placeholder="SLAM showcase photo" />}
          lead={foundation.lead}
          aside={foundation.aside}
          action={<Button href={foundation.url}>Learn more</Button>}
        />
      </Section>

      <Section index="02" title="The story" note="2016 to 2018" gap="sm" id="story">
        <Timeline entries={story} />
      </Section>

      <Section index="03" title="Scholarship recipients" note={`${recipients.length} awards`} gap="lg" id="recipients">
        <CardGrid variant="pairs">
          {recipients.map((card) => (
            <InfoCard key={card.title} {...card} />
          ))}
        </CardGrid>
      </Section>

      <CtaBand />
    </InnerPage>
  );
}
