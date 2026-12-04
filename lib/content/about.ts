/**
 * About content, copied from reference/pages/About.html.
 * Mirrors the experience post type, skill_group taxonomy and About page fields in
 * docs/Content-Model.md; replaced by WordPress queries in step 10.
 */
import { settings, yearsOfExperience } from "@/lib/site";
import type { InfoCardData } from "@/components/molecules/Info-Card/Info-Card";

export type Experience = {
  employer: string;
  role: string;
  start: string;
  /** null = present; undefined = a single year (no range). */
  end?: string | null;
  summary: string;
  clients?: string[];
};

export const aboutPage = {
  note: "Profile · Experience · Toolbox · Philanthropy",
  specs: [
    { key: "Role", value: "Digital Consultant" },
    { key: "Experience", value: settings.experience },
    { key: "Base", value: "Atlanta, GA" },
    { key: "Availability", value: "Open" },
  ],
  statement: `A seasoned, analytical creative technologist with over ${yearsOfExperience()} years of experience.`,
  profile: {
    lead: "I’m a creative technologist with a developer’s background and more than ten years in digital.",
    text: "I like hard problems, I know the development space well, and I take projects from inception to completion. Along the way I build real rapport with clients and the teams I work with.",
    caption: "Fig. 01 · Justin L. Bannister",
    place: "Atlanta, GA",
  },
};

export const experience: Experience[] = [
  {
    employer: "JSTN",
    role: "Freelance Contractor",
    start: "2009",
    end: null,
    summary:
      "Strategy, development and social media marketing for my own clients, with results including a 1,000% boost in webinar registrations and a 350% rise in website traffic.",
    clients: [
      "CloudTalk Interactive",
      "Creative Mischief",
      "Cox Communications",
      "Fidelum Consulting",
      "Fireworks By Design",
      "Imagine Exhibitions",
      "Jacobs Agency",
      "Luckie & Co.",
      "NYSPMR",
      "What To Know",
    ],
  },
  {
    employer: "Luckie & Co.",
    role: "Lead Developer",
    start: "2022",
    end: "2023",
    summary:
      "Led and mentored a team of front-end developers, worked with clients, product managers and designers on requirements, and kept the codebase documented and every build fully responsive.",
    clients: ["Civil Rights Trail", "Dovato", "Luckie & Co.", "Luckie Health", "Panama City Beach"],
  },
  {
    employer: "Cox Communications",
    role: "Senior Technology Manager",
    start: "2019",
    end: "2021",
    summary:
      "Led the shift to touchless experiences across digital signage, native apps and the web, with QR campaigns and a sales tool that gave in-store teams lead management and a recommendation engine.",
    clients: [
      "Discover Cox App",
      "Discover Cox Ecommerce Platform & Sales Tool",
      "In-Store Digital Retail Experience",
      "The Connections Project",
    ],
  },
  {
    employer: "SapientRazorfish",
    role: "Senior Developer L1",
    start: "2015",
    end: "2019",
    summary:
      "Built component-based sites from custom designs, a cross-domain login component used across AT&T brands, and an in-store experience for Cox Enterprises with Second Story. Ran accessibility audits to Level A and AA.",
    clients: ["Las Vegas Market", "The North Face", "Altria / Marlboro", "Cox Enterprises", "AT&T", "VALIC"],
  },
  {
    employer: "Sagepath Reply",
    role: "Front-End Developer",
    start: "2013",
    end: "2015",
    summary:
      "Front-end development for agency clients: fully responsive sites, including annual reports and prelaunch sites, and customer community forums built on Lithium.",
    clients: ["Coca-Cola", "Home Depot", "RockTenn", "NES Rentals", "McKesson", "Best Buy", "Autodesk"],
  },
  {
    employer: "Shaw Industries",
    role: "Front-End Developer",
    start: "2011",
    end: "2013",
    summary:
      "Web development for five commercial brands, centralized into one mobile-first WordPress installation that cut microsite update time by 40 percent.",
    clients: ["Shaw Contract Group", "Patcraft", "Shaw Hospitality Group", "Shaw Floors"],
  },
  {
    employer: "Nebo Agency",
    role: "Intern",
    start: "2010",
    summary: "A three-month internship in Atlanta.",
  },
];

export const toolbox: { label: string; items: string[] }[] = [
  {
    label: "Build",
    items: ["HTML", "CSS", "JavaScript", "JSON", "PHP", "React", "Redux", "WordPress", "CMS", "Apache", "Adobe CC"],
  },
  {
    label: "Practice",
    items: [
      "Front-End",
      "Web Dev.",
      "Web Applications",
      "Mobile Dev.",
      "Software Dev.",
      "Programming",
      "UI/UX",
      "SEO",
      "Digital Marketing",
    ],
  },
  { label: "Method", items: ["Agile", "Scrum"] },
];

export const philanthropy: InfoCardData[] = [
  {
    meta: "President · Since 2018",
    title: "The Bannister Foundation",
    body: "A scholarship program with the University of Georgia that awards laptops to prospective graduates who show groundbreaking innovation and forward-thinking drive.",
  },
  {
    meta: "Community Volunteer",
    title: "Habitat for Humanity",
    body: "Volunteering with the nonprofit that helps people build or improve a place to call home.",
  },
  {
    meta: "Student Mentor",
    title: "University of Georgia",
    body: "Weekly mentoring on succeeding in school, through The New Media Institute.",
  },
];

export const ventures: InfoCardData[] = [
  {
    meta: "CEO · Since 2019",
    title: "PARQ",
    body: "A product for managing gated residential parking in Atlanta, started in 2019 with students from the University of Georgia’s New Media Institute.",
  },
  {
    meta: "Realtor",
    title: "Keller Williams",
    body: "Licensed in Georgia, with Keller Williams Buckhead.",
  },
];
