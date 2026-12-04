import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHero from "@/components/atoms/Page-Hero/Page-Hero";
import Statement from "@/components/atoms/Statement/Statement";
import CtaBand from "@/components/molecules/Cta-Band/Cta-Band";
import Gallery from "@/components/molecules/Gallery/Gallery";
import Section from "@/components/molecules/Section/Section";
import SpecRow from "@/components/molecules/Spec-Row/Spec-Row";
import Button from "@/components/atoms/Button/Button";
import InnerPage, { IntroAction } from "@/components/templates/Inner-Page/Inner-Page";
import { getProjectPart, projects } from "@/lib/content/projects";

type Params = { params: Promise<{ slug: string; part: string }> };

// Sub-project pages reuse the project detail layout (Justin, 2026-12-04; no design exists for them).
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.flatMap((project) => (project.detail?.parts ?? []).map((part) => ({ slug: project.slug, part: part.slug })));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug, part } = await params;
  const found = getProjectPart(slug, part);
  return found ? { title: `${found.part.title} · ${found.project.title}`, description: found.part.summary } : {};
}

export default async function ProjectPartPage({ params }: Params) {
  const { slug, part: partSlug } = await params;
  const found = getProjectPart(slug, partSlug);
  if (!found) notFound();
  const { project, part, index, total } = found;
  const pad = (n: number) => String(n).padStart(2, "0");
  const count = part.shots.length;
  const media = part.shots.every((shot) => shot.video) ? "Video" : part.layout === "single" ? "Image" : "Screens";
  return (
    <InnerPage
      index="04"
      title="Projects"
      crumb={`${project.title} / ${part.title}`}
      note={`Project ${pad(index + 1)} of ${pad(total)}`}
      back={{ href: `/projects/${project.slug}`, label: project.title, shortLabel: "Back" }}
      intro={
        <>
          <PageHero title={part.title} size="project" />
          <SpecRow
            label="Project at a glance"
            specs={[
              { key: "Client", value: part.client ?? project.client },
              { key: "Role", value: project.role },
              { key: "Team", value: project.detail?.specs.find((spec) => spec.key === "Team")?.value ?? project.context },
              ...(count > 0 ? [{ key: media, value: pad(count) }] : []),
            ]}
          />
          <Statement>{part.summary}</Statement>
          {part.url && (
            <IntroAction>
              <Button href={part.url} variant="outline" arrow>
                Visit site
              </Button>
            </IntroAction>
          )}
        </>
      }
    >
      {count > 0 && (
        <Section index="01" title={media === "Screens" ? "Screens" : media} note={`Fig. 01 · ${count} ${media.toLowerCase()}`} gap="xl">
          <Gallery layout={part.layout} shots={part.shots} name={part.title} />
        </Section>
      )}
      <CtaBand />
    </InnerPage>
  );
}
