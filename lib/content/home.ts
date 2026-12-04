/**
 * Homepage content, from docs/Pages.md ("Home") and the component specimens in
 * reference/components/. Replaced by the Home page, Site settings, brand and
 * testimonial queries in step 10.
 */

export type Stat = { number: string; label: string };
export type Brand = { name: string; category: string };
export type Testimonial = { quote: string; name: string; relationship: string; source: string; year: string };

export const homePage = {
  greeting: "Hello,",
  title: "Hello, I’m Justin",
  statement: "I help business owners and agencies plan, build and look after websites that solve real problems.",
  cta: "Have a project? Let’s chat.",
};

export const readout = {
  title: "System readout",
  rows: [
    { key: "Focus", value: "Front-end · UI/UX · Strategy" },
    { key: "Stack", value: "WordPress · React · PHP · JS" },
    { key: "Base", value: "Atlanta, GA" },
  ],
};

export const stats: Stat[] = [
  { number: "1,000%", label: "boost in webinar registrations for a client." },
  { number: "350%", label: "surge in a client’s website traffic." },
  { number: "40%", label: "less development time on microsite updates." },
];

// Shown as text. Logos need each brand's permission (docs/Open-Questions.md).
export const brands: Brand[] = [
  { category: "Commercial Real Estate", name: "CBL Properties" },
  { category: "Consumer Goods", name: "Coca-Cola" },
  { category: "Finance & Insurance", name: "AIG" },
  { category: "Finance & Insurance", name: "Discover" },
  { category: "Finance & Insurance", name: "RBC Capital Markets" },
  { category: "Finance & Insurance", name: "VALIC" },
  { category: "Flooring & Building Materials", name: "Patcraft" },
  { category: "Flooring & Building Materials", name: "Shaw Contract Group" },
  { category: "Flooring & Building Materials", name: "Shaw Industries" },
  { category: "Healthcare & Pharmaceuticals", name: "Form Health" },
  { category: "Healthcare & Pharmaceuticals", name: "GSK" },
  { category: "Healthcare & Pharmaceuticals", name: "ViiV Healthcare" },
  { category: "Metals & Manufacturing", name: "Nucor Steel" },
  { category: "Retail", name: "Best Buy" },
  { category: "Retail", name: "The Home Depot" },
  { category: "Technology & Telecommunications", name: "Autodesk" },
  { category: "Technology & Telecommunications", name: "Cox Communications" },
  { category: "Technology & Telecommunications", name: "Google" },
  { category: "Tourism & Cultural Heritage", name: "Alabama Tourism" },
  { category: "Tourism & Cultural Heritage", name: "U.S. Civil Rights Trail" },
];

export const testimonial: Testimonial = {
  quote: "Justin is a joy to work with. He’s a talented developer, quick to respond to requests, and simply fun to be around.",
  name: "Dannielle Boozer",
  relationship: "Teammate",
  source: "LinkedIn recommendation",
  year: "2023",
};
