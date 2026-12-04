/**
 * Static site data, copied from reference/pages. Replaced by WordPress queries in
 * step 10 (docs/Content-Model.md): the menu from the "Primary" menu, dropdown rows
 * from service_package and project, settings from the ACF options page.
 */

export type NavChild = { label: string; href: string };
export type NavItem = {
  index: string;
  label: string;
  href: string;
  children?: NavChild[];
  allLabel?: string;
};

export const services: NavChild[] = [
  { label: "Basic website", href: "/services#basic-website" },
  { label: "Custom website", href: "/services#custom-website" },
  { label: "Branding + basic website", href: "/services#branding-basic-website" },
  { label: "Branding + custom website", href: "/services#branding-custom-website" },
];

// Only the real projects. 03 and 04 in the reference are invented and never ship.
export const projects: NavChild[] = [
  { label: "Cox Communications", href: "/projects/cox-communications" },
  { label: "Sagepath", href: "/projects/sagepath" },
  { label: "SapientRazorfish", href: "/projects/sapientrazorfish" },
  { label: "Shaw Industries", href: "/projects/shaw-industries" },
];

export const primaryNav: NavItem[] = [
  { index: "01", label: "About", href: "/about" },
  { index: "02", label: "Philanthropy", href: "/philanthropy" },
  { index: "03", label: "Services", href: "/services", children: services, allLabel: "All services" },
  { index: "04", label: "Projects", href: "/projects", children: projects, allLabel: "All projects" },
  { index: "05", label: "Contact", href: "/contact" },
];

/** Justin graduated in December 2009; experience counts from then. */
export const careerStart = new Date(2009, 11, 1);

/** Whole years since careerStart. Static pages pick up the new count on each build. */
export function yearsOfExperience(now: Date = new Date()): number {
  let years = now.getFullYear() - careerStart.getFullYear();
  if (now.getMonth() < careerStart.getMonth()) years -= 1;
  return years;
}

export const settings = {
  url: "https://justinlbannister.com",
  name: "Justin L. Bannister",
  role: "Digital Consultant",
  availability: "Open",
  availabilityNote: "Open for projects",
  experience: `${yearsOfExperience()}+ years`,
  city: "Atlanta",
  timeZone: "America/New_York",
  email: "JustinLBannister@gmail.com",
  phone: "404-326-4694",
  replyTime: "Within 24 hours",
  linkedinUrl: "https://www.linkedin.com/in/justin-l-bannister/",
  linkedinHandle: "justin-l-bannister",
};
