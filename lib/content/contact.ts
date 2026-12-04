import type { InfoCardData } from "@/components/molecules/Info-Card/Info-Card";

// Contact page copy, from reference/pages/Contact.html. Replaced by the Contact page fields in step 10.
export const contactPage = {
  note: "Replies within 24 hours",
  intro:
    "Please reach out with any questions or project ideas, and I will get back to you within 24 hours. I look forward to working with you to reach your goals.",
  packageOptions: [
    { value: "basic-website", label: "Basic website" },
    { value: "custom-website", label: "Custom website" },
    { value: "branding-basic-website", label: "Branding + basic website" },
    { value: "branding-custom-website", label: "Branding + custom website" },
  ],
};

export const nextSteps: InfoCardData[] = [
  { meta: "01", metaEnd: "Today", title: "Send the brief", body: "Fill out the form with a few lines about what you need." },
  { meta: "02", metaEnd: "Within 24 hours", title: "I reply", body: "You hear back from me directly, with questions or next steps." },
  { meta: "03", metaEnd: "Next", title: "We talk it through", body: "A call or an email thread, whichever suits you, to shape the project." },
];
