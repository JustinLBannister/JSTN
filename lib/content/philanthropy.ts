/**
 * Philanthropy content, copied from reference/pages/Philanthropy.html.
 * Mirrors the Philanthropy page fields in docs/Content-Model.md (story rows, recipients);
 * replaced by WordPress queries in step 10.
 */
import type { InfoCardData } from "@/components/molecules/Info-Card/Info-Card";
import type { TimelineEntry } from "@/components/molecules/Timeline-Row/Timeline-Row";

export const philanthropyPage = {
  note: "The Bannister Foundation",
  status: "Since 2018",
  specs: [
    { key: "Program", value: "The Bannister Foundation" },
    { key: "Partner", value: "University of Georgia" },
    { key: "Founded", value: "2018" },
    { key: "Awarded", value: "2 MacBooks" },
  ],
  statement: "Activating personal growth through emerging technology.",
  foundation: {
    // The reference image is an FPO stand-in; the frame stays empty until a real photo exists.
    figureLabel: "Fig. 01 · SLAM showcase",
    lead: "In 2018 I created The Bannister Foundation, a scholarship program through the University of Georgia. It provides laptops to prospective graduates, based on the innovation and forward-thinking drive they submit.",
    aside: {
      label: "What is SLAM?",
      text: "SLAM is the New Media Institute’s end-of-semester showcase at Grady College. Students run booths, present their projects, let people try what they built and answer questions.",
    },
    url: "http://thebannister.foundation/",
  },
};

export const story: TimelineEntry[] = [
  {
    when: "2016",
    title: "A reason to give",
    body: "After losing my father in 2016, I went looking for a way to lift my spirits. A talk by Dave Ramsey at my local church, about giving back through money, personal time and what you know, pointed the way.",
  },
  {
    when: "UGA",
    title: "Back to my alma mater",
    body: "The New Media Institute’s SLAM showcase inspired me to give back to the University of Georgia. I remembered two years at school struggling to get the latest tools and technology, which my peers needed too.",
  },
  {
    when: "Summer 2018",
    title: "The challenge",
    body: "I reached out to Chris Gerlach to plan the program, then challenged SLAM students to present their capstone projects and explain how their technology would benefit the future.",
  },
];

export const recipients: InfoCardData[] = [
  { meta: "01", metaEnd: "New MacBook", title: "Annie Campbell", body: "First official scholarship winner.", large: true },
  { meta: "02", metaEnd: "New MacBook", title: "Christina Conner", body: "First official scholarship winner.", large: true },
];
