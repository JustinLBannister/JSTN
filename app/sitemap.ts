import type { MetadataRoute } from "next";
import { projects } from "@/lib/content/projects";
import { settings } from "@/lib/site";

// Every public page. The styleguide and the purchase-complete page stay out.
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/philanthropy", "/services", "/projects", "/contact", "/domains", "/privacy", "/terms", "/sitemap"];
  const projectPages = projects
    .filter((project) => project.detail)
    .flatMap((project) => [
      `/projects/${project.slug}`,
      ...(project.detail?.parts ?? []).map((part) => `/projects/${project.slug}/${part.slug}`),
    ]);
  return [...pages, ...projectPages].map((path) => ({ url: `${settings.url}${path}` }));
}
