import type { Metadata } from "next";
import PageHero from "@/components/atoms/Page-Hero/Page-Hero";
import CtaBand from "@/components/molecules/Cta-Band/Cta-Band";
import CaseStudy from "@/components/organisms/Case-Study/Case-Study";
import InnerPage from "@/components/templates/Inner-Page/Inner-Page";
import { projects, projectsPage } from "@/lib/content/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: projectsPage.intro,
};

export default function ProjectsPage() {
  return (
    <InnerPage
      index="04"
      title="Projects"
      note={projectsPage.note}
      introGap="tight"
      intro={
        <>
          <PageHero title="Selected work" />
          <p className="jstn-lead">{projectsPage.intro}</p>
        </>
      }
    >
      {projects.map((project, index) => (
        <CaseStudy key={project.slug} project={project} index={index} total={projects.length} />
      ))}
      <CtaBand />
    </InnerPage>
  );
}
