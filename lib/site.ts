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
  { label: "Sagepath", href: "/projects#sagepath" },
];

export const primaryNav: NavItem[] = [
  { index: "01", label: "About", href: "/about" },
  { index: "02", label: "Philanthropy", href: "/philanthropy" },
  { index: "03", label: "Services", href: "/services", children: services, allLabel: "All services" },
  { index: "04", label: "Projects", href: "/projects", children: projects, allLabel: "All projects" },
  { index: "05", label: "Contact", href: "/contact" },
];

export const settings = {
  name: "Justin L. Bannister",
  role: "Digital Consultant",
  availability: "Open",
  availabilityNote: "Open for projects",
  experience: "15+ years",
  city: "Atlanta",
  timeZone: "America/New_York",
  email: "JustinLBannister@gmail.com",
  phone: "404-326-4694",
  replyTime: "Within 24 hours",
  linkedinUrl: "https://www.linkedin.com/in/justin-l-bannister/",
  linkedinHandle: "justin-l-bannister",
};
