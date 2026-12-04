import type { Metadata } from "next";
import PageHero from "@/components/atoms/Page-Hero/Page-Hero";
import { LinkRowList, type LinkRowData } from "@/components/atoms/Link-Row/Link-Row";
import Section from "@/components/molecules/Section/Section";
import InnerPage from "@/components/templates/Inner-Page/Inner-Page";
import { projects } from "@/lib/content/projects";
import { primaryNav, services } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sitemap",
  description: "Every page on the site.",
};

// A readable list of every public page. The XML version for search engines is app/sitemap.ts.
export default function SitemapPage() {
  const pad = (n: number) => String(n).padStart(2, "0");
  const main: LinkRowData[] = [
    { href: "/", label: "[00]", value: "Home", note: "/" },
    ...primaryNav.map((item) => ({ href: item.href, label: `[${item.index}]`, value: item.label, note: item.href })),
  ];
  const serviceRows: LinkRowData[] = services.map((service, index) => ({
    href: service.href,
    label: pad(index + 1),
    value: service.label,
    note: "Services",
  }));
  const more: LinkRowData[] = [
    { href: "/domains", label: "01", value: "Domains for sale", note: "/domains" },
    { href: "/privacy", label: "02", value: "Privacy", note: "/privacy" },
    { href: "/terms", label: "03", value: "Terms", note: "/terms" },
  ];
  const withDetail = projects.filter((project) => project.detail);
  const pageCount = main.length + more.length + withDetail.reduce((n, p) => n + 1 + (p.detail?.parts.length ?? 0), 0);

  return (
    <InnerPage
      title="Sitemap"
      note={`${pageCount} pages`}
      introGap="tight"
      intro={<PageHero title="Sitemap" />}
    >
      <Section index="01" title="Pages" note={`${main.length} pages`} gap="sm">
        <LinkRowList rows={main} />
      </Section>
      <Section index="02" title="Services" note={`${serviceRows.length} packages`} gap="sm">
        <LinkRowList rows={serviceRows} />
      </Section>
      {withDetail.map((project, index) => (
        <Section key={project.slug} index={pad(index + 3)} title={project.title} note={`${project.detail?.parts.length} projects`} gap="sm">
          <LinkRowList
            rows={[
              { href: `/projects/${project.slug}`, label: "00", value: `${project.title} overview`, note: project.role },
              ...(project.detail?.parts ?? []).map((part, partIndex) => ({
                href: `/projects/${project.slug}/${part.slug}`,
                label: pad(partIndex + 1),
                value: part.title,
                note: part.client ?? project.client,
              })),
            ]}
          />
        </Section>
      ))}
      <Section index={pad(withDetail.length + 3)} title="More" note={`${more.length} pages`} gap="sm">
        <LinkRowList rows={more} />
      </Section>
    </InnerPage>
  );
}
