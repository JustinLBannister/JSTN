/**
 * Services content, copied from reference/pages/Services.html.
 * Mirrors the service_package post type in docs/Content-Model.md; replaced by
 * WordPress queries in step 10.
 */

export type ServicePackage = {
  slug: string;
  title: string;
  priceTier: string;
  /** One line for the homepage Package-Card. Falls back to description. */
  shortDescription?: string;
  description: string;
  inclusions: string[];
};

export type Offer = {
  title: string;
  price: string;
  description: string;
  inclusions?: string[];
};

export const servicesPage = {
  note: "Consults and hourly work · $125 / hr",
  specs: [
    { key: "Hourly rate", value: "$125 / hr" },
    { key: "Initial consult", value: "$125" },
    { key: "Hosting", value: "$199 – $499 / month" },
    { key: "Out of scope", value: "$125 / hr flat" },
  ],
  statement:
    "I offer packages built from similar projects I have done before, to get you where you need to be. Extras can be added à la carte. Don’t see what you’re looking for? Not a problem. We can discuss it during our consult.",
  finePrint:
    "Prices are typical ranges, not exact, and may vary with your needs. The right package or solution is settled after the initial consultation. All websites are hosted with WP Engine on my dedicated server, ranging from $199 to $499 a month, in addition to the package cost. Work outside of scope is billed at a flat $125 an hour.",
};

export const packages: ServicePackage[] = [
  {
    slug: "basic-website",
    title: "Basic website",
    priceTier: "$ – $$",
    shortDescription: "A responsive WordPress site of 5–25 pages with analytics, forms and DNS setup.",
    description:
      "A WordPress site that works on every screen, set up with the essentials and ready to go on one production environment.",
    inclusions: [
      "WordPress CMS",
      "Fully responsive",
      "Google Analytics",
      "WP Forms",
      "Simple integrations",
      "Maps",
      "Social media feeds",
      "3–4 layouts",
      "5–25 pages",
      "DNS setup",
      "One environment",
    ],
  },
  {
    slug: "custom-website",
    title: "Custom website",
    priceTier: "$$ – $$$",
    description: "Everything in the basic package, with more room to tailor it to how your business runs.",
    inclusions: [
      "Everything in Basic",
      "More customization",
      "Added layouts or pages",
      "2–3 test environments",
      "API customization",
      "Automations",
      "Payment portals",
    ],
  },
  {
    slug: "branding-basic-website",
    title: "Custom branding with basic website",
    priceTier: "$$$ – $$$$",
    description: "A full set of brand assets first, then a basic website built to match the new branding.",
    inclusions: [
      "Logo",
      "Color palette",
      "Typography",
      "Business cards",
      "Letterheads",
      "Stationery",
      "Posters",
      "Social media assets",
      "Custom website templates",
      "Basic website",
    ],
  },
  {
    slug: "branding-custom-website",
    title: "Custom branding with custom website",
    priceTier: "$$$$ – $$$$$+",
    description:
      "The first three packages combined, scoped over a few discovery meetings to give you the proper digital experience.",
    inclusions: [
      "Online store",
      "Integrations",
      "API work",
      "Custom templates",
      "Custom plugins",
      "Automation",
      "Custom branding",
      "Discovery meetings",
    ],
  },
];

// The retainer's hours and price are placeholders Justin still has to fill (Open-Questions #7).
export const offers: Offer[] = [
  {
    title: "Hosting",
    price: "$199 – $499 / month",
    description: "WP Engine hosting on my dedicated server, set up with every website I build.",
  },
  {
    title: "Monthly retainer",
    price: "[HOURS] hrs · [PRICE] / month",
    description:
      "A set block of hours each month, so your site keeps improving after launch instead of standing still.",
    inclusions: [
      "Content updates",
      "New pages and layouts",
      "Analytics and reporting",
      "Plugin and security updates",
      "Priority response",
    ],
  },
  {
    title: "Hourly",
    price: "$125 / hr",
    description: "Consults and one-off work, billed by the hour as needs come up.",
  },
];
