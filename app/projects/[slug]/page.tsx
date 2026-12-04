import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHero from "@/components/atoms/Page-Hero/Page-Hero";
import Statement from "@/components/atoms/Statement/Statement";
import CtaBand from "@/components/molecules/Cta-Band/Cta-Band";
import SpecRow from "@/components/molecules/Spec-Row/Spec-Row";
import ProjectSection from "@/components/organisms/Project-Section/Project-Section";
import InnerPage from "@/components/templates/Inner-Page/Inner-Page";
import { getProject, projects } from "@/lib/content/projects";

type Params = { params: Promise<{ slug: string }> };

// Only projects with a detail page get a route; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.filter((project) => project.detail).map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const project = getProject((await params).slug);
  return project ? { title: project.title, description: project.detail?.statement } : {};
}

export default async function ProjectPage({ params }: Params) {
  const project = getProject((await params).slug);
  if (!project?.detail) notFound();
  const { specs, statement, parts } = project.detail;
  const number = String(projects.indexOf(project) + 1).padStart(2, "0");
  const total = String(projects.length).padStart(2, "0");
  return (
    <InnerPage
      index="04"
      title="Projects"
      crumb={project.title}
      note={`Project ${number} of ${total}`}
      back={{ href: "/projects", label: "All projects", shortLabel: "All" }}
      intro={
        <>
          <PageHero title={project.title} size="project" />
          <SpecRow specs={specs} label="Project at a glance" />
          <Statement>{statement}</Statement>
        </>
      }
    >
      {parts.map((part, index) => (
        <ProjectSection key={part.slug} part={part} index={index} href={`/projects/${project.slug}/${part.slug}`} />
      ))}
      <CtaBand />
    </InnerPage>
  );
}
