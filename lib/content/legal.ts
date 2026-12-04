/**
 * Legal pages. The section bodies are the design's prompts, not policy text:
 * Justin supplies the real text, reviewed by a lawyer (docs/Open-Questions.md, item 11).
 */

export type LegalSectionData = { id: string; title: string; body: string[] };
export type LegalPageData = { title: string; updated: string; sections: LegalSectionData[] };

export const privacy: LegalPageData = {
  title: "Privacy policy",
  updated: "[DATE]",
  sections: [
    {
      id: "what-i-collect",
      title: "What I collect",
      body: ["[YOUR POLICY TEXT: what the contact and project forms collect: name, phone, email, project details and any uploaded brief]"],
    },
    {
      id: "how-i-use-it",
      title: "How I use it",
      body: ["[YOUR POLICY TEXT: replying to enquiries, scoping projects and sending invoices, and how long records are kept]"],
    },
    {
      id: "cookies-and-analytics",
      title: "Cookies and analytics",
      body: ["[YOUR POLICY TEXT: which analytics run on the site, what they record, and how visitors can accept or decline]"],
    },
    {
      id: "payments",
      title: "Payments",
      body: ["[YOUR POLICY TEXT: how the $125 initial consultation charge is processed and which payment provider handles card details]"],
    },
    {
      id: "hosting-and-third-parties",
      title: "Hosting and third parties",
      body: ["[YOUR POLICY TEXT: WP Engine hosting and any other services that store or process visitor data]"],
    },
    {
      id: "your-choices",
      title: "Your choices",
      body: ["[YOUR POLICY TEXT: how someone asks to see, correct or delete their information]"],
    },
    { id: "contact", title: "Contact", body: ["[YOUR POLICY TEXT: who to contact about this policy]"] },
  ],
};

// Headings from the Terms & Conditions on the current site. Text to come from Justin.
export const terms: LegalPageData = {
  title: "Terms and conditions",
  updated: "[DATE]",
  sections: [
    "No guarantees",
    "Term; termination",
    "Ownership, grant of rights",
    "Payment",
    "Indemnification",
    "Confidentiality",
    "Miscellaneous",
    "Submission",
  ].map((title) => ({
    id: title.toLowerCase().replace(/[^a-z]+/g, "-").replace(/-$/, ""),
    title,
    body: [`[YOUR TERMS TEXT: ${title.toLowerCase()}]`],
  })),
};
