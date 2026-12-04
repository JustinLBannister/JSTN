import type { Spec } from "@/components/molecules/Spec-Row/Spec-Row";

// Projects. Static until step 10, when the Project post type in WordPress feeds this.
// Projects 03 and 04 in the design (Fieldnote Health, Copperline Coffee) are invented placeholders and are not shipped.

/** Screenshots and video on the current site's media library. Step 10 swaps these for the Project gallery field. */
const media = "https://justinlbannister.com/wp-content/uploads";
const uploads = `${media}/2020/07`;

export type GalleryShot = { label: string; src?: string; video?: string };

export type ProjectPart = {
  /** URL segment of the sub-project page: /projects/<project>/<slug>. */
  slug: string;
  title: string;
  summary: string;
  /** "wide" = 16:9 screens, "tall" = 3:4 phone screens, "single" = one 16:9 image. */
  layout: "wide" | "tall" | "single";
  shots: GalleryShot[];
};

export type Project = {
  slug: string;
  context: string;
  disciplines: string;
  title: string;
  client: string;
  role: string;
  summary: string;
  hasDetail: boolean;
  preview: { caption: string; headline: string; note: string };
  detail?: { specs: Spec[]; statement: string; parts: ProjectPart[] };
};

export const projectsPage = {
  intro: "Two projects, from first brief to launch.",
  note: "Selected work",
};

export const projects: Project[] = [
  {
    slug: "cox-communications",
    context: "The Brand Studio",
    disciplines: "Digital signage · Native apps · Web",
    title: "Cox Communications",
    client: "Cox Communications",
    role: "Senior Technology Manager",
    summary: "Digital signage, native apps and web projects, reimagining customer journeys for a more touchless experience.",
    hasDetail: true,
    preview: { caption: "iPad remote", headline: "Retail 3.0 Store Experience.", note: "3 projects inside" },
    detail: {
      specs: [
        { key: "Role", value: "Senior Technology Manager" },
        { key: "Team", value: "The Brand Studio" },
        { key: "Scope", value: "Digital signage · Native apps · Web" },
        { key: "Projects", value: "03" },
      ],
      statement:
        "Wide-ranging work across digital signage, native applications and the web: reimagining customer journeys for a more touchless experience while keeping engagement at pre-pandemic levels.",
      parts: [
        {
          slug: "retail-3-0-store-experience",
          title: "Cox Retail 3.0 Store Experience",
          summary:
            "An in-store iPad remote for the Retail 3.0 store experience, covering resting, products, HomeLife overview and demo screens.",
          layout: "wide",
          shots: [
            { label: "Resting", src: `${uploads}/cox-retail-3.0-store-ipad-remote-resting-1920x1080-1.jpg` },
            { label: "Products", src: `${uploads}/cox-retail-3.0-store-ipad-remote-products-1920x1080-1.jpg` },
            { label: "HomeLife overview", src: `${uploads}/cox-retail-3.0-store-ipad-remote-homelife-overview-1920x1080-1.jpg` },
            { label: "HomeLife demo · start", src: `${uploads}/cox-retail-3.0-store-ipad-remote-homelife-demo-start-1920x1080-1.jpg` },
            { label: "HomeLife demo", src: `${uploads}/cox-retail-3.0-store-ipad-remote-homelife-demo-1920x1080-1.jpg` },
            { label: "HomeLife demo · stop", src: `${uploads}/cox-retail-3.0-store-ipad-remote-homelife-demo-stop-1920x1080-1.jpg` },
          ],
        },
        {
          slug: "discover-cox-app",
          title: "Discover Cox App",
          summary: "A mobile app showing Cox products and Contour TV.",
          layout: "tall",
          shots: [
            { label: "App home", src: `${uploads}/discover-cox-app.png` },
            { label: "Products", src: `${uploads}/discover-cox-app-products.png` },
            { label: "Contour TV", src: `${uploads}/discover-cox-app-contour-tv.png` },
            { label: "Contour TV · two", src: `${uploads}/discover-cox-app-contour-tv-two.png` },
          ],
        },
        {
          slug: "the-connections-project",
          title: "The Connections Project",
          summary: "[ADD A LINE ABOUT THIS PROJECT]",
          layout: "single",
          shots: [{ label: "The Connections Project", src: `${uploads}/the-connections-project.jpg` }],
        },
      ],
    },
  },
  {
    slug: "sagepath",
    context: "Agency",
    disciplines: "Front-end · UI/UX · Responsive",
    title: "Sagepath",
    client: "Sagepath",
    role: "Front-End Developer",
    summary:
      "Front-end work alongside designers, bringing responsive design to clients, plus interactive experiences for The World of Coca-Cola’s bottle room in Atlanta.",
    hasDetail: true,
    preview: { caption: "Interactive timeline", headline: "World of Coca-Cola Timeline.", note: "World of Coca-Cola · Home Depot" },
    detail: {
      specs: [
        { key: "Role", value: "Front-End Developer" },
        { key: "Team", value: "Sagepath" },
        { key: "Scope", value: "Front-end · UI/UX · Responsive" },
        { key: "Projects", value: "02" },
      ],
      // From the current site's Sagepath page.
      statement:
        "Sagepath was a place that allowed me to work closely with the designers and help facilitate the UI/UX process on several projects, and get responsive design off the ground for clients as it was becoming an industry standard.",
      parts: [
        {
          slug: "world-of-coca-cola",
          title: "World of Coca-Cola Timeline",
          summary: "Interactive experiences for The World of Coca-Cola’s bottle room in Atlanta.",
          layout: "single",
          shots: [{ label: "Interactive timeline", video: `${media}/2020/08/world-of-coca-cola-timeline.mov` }],
        },
        {
          slug: "home-depot-annual-report",
          title: "Home Depot Annual Report",
          summary: "[ADD A LINE ABOUT THIS PROJECT]",
          layout: "single",
          shots: [{ label: "Home Depot Annual Report" }],
        },
      ],
    },
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getProjectPart(slug: string, partSlug: string) {
  const project = getProject(slug);
  const parts = project?.detail?.parts ?? [];
  const index = parts.findIndex((part) => part.slug === partSlug);
  return project && index >= 0 ? { project, part: parts[index], index, total: parts.length } : undefined;
}
