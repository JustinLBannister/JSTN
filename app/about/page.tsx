import type { Metadata } from "next";
import CardGrid from "@/components/atoms/Card-Grid/Card-Grid";
import PageHero from "@/components/atoms/Page-Hero/Page-Hero";
import Statement from "@/components/atoms/Statement/Statement";
import CtaBand from "@/components/molecules/Cta-Band/Cta-Band";
import { ExperienceList } from "@/components/molecules/Experience-Row/Experience-Row";
import InfoCard from "@/components/molecules/Info-Card/Info-Card";
import Profile from "@/components/molecules/Profile/Profile";
import Section from "@/components/molecules/Section/Section";
import SpecRow from "@/components/molecules/Spec-Row/Spec-Row";
import TagGroup from "@/components/molecules/Tag-Group/Tag-Group";
import InnerPage from "@/components/templates/Inner-Page/Inner-Page";
import { aboutPage, experience, philanthropy, toolbox, ventures } from "@/lib/content/about";

export const metadata: Metadata = {
  title: "About",
  description: aboutPage.statement,
};

const years = experience.map((item) => Number(item.start));
const skillCount = toolbox.reduce((total, group) => total + group.items.length, 0);

export default function AboutPage() {
  return (
    <InnerPage
      index="01"
      title="About"
      note={aboutPage.note}
      intro={
        <>
          <PageHero title="About Justin" />
          <SpecRow specs={aboutPage.specs} label="At a glance" />
          <Statement>{aboutPage.statement}</Statement>
        </>
      }
    >
      <Section index="01" title="Profile" note="Fig. 01" gap="xl" id="profile">
        <Profile {...aboutPage.profile} />
      </Section>

      <Section
        index="02"
        title="Experience"
        note={`${experience.length} roles · ${Math.min(...years)} to present`}
        gap="sm"
        id="experience"
      >
        <ExperienceList items={experience} />
      </Section>

      <Section index="03" title="Toolbox" note={`${skillCount} skills`} gap="xl" id="toolbox">
        <CardGrid variant="wide" label="Skills by group">
          {toolbox.map((group) => (
            <TagGroup key={group.label} label={group.label} items={group.items} />
          ))}
        </CardGrid>
      </Section>

      <Section index="04" title="Philanthropy" note="Giving back" gap="lg" id="philanthropy">
        <CardGrid>
          {philanthropy.map((card) => (
            <InfoCard key={card.title} {...card} />
          ))}
        </CardGrid>
      </Section>

      <Section index="05" title="Other ventures" note="Outside the day job" gap="lg" id="ventures">
        <CardGrid>
          {ventures.map((card) => (
            <InfoCard key={card.title} {...card} />
          ))}
        </CardGrid>
      </Section>

      <CtaBand />
    </InnerPage>
  );
}
