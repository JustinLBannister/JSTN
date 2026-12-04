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
  /** Empty until images exist; the page then skips its gallery. */
  shots: GalleryShot[];
  /** The client, when it differs from the project's (agency work). */
  client?: string;
  /** The live site or write-up, linked from the current About page. */
  url?: string;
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
  intro: "Selected projects, from first brief to launch.",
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
    preview: { caption: "Interactive timeline", headline: "World of Coca-Cola Timeline.", note: "7 projects inside" },
    detail: {
      specs: [
        { key: "Role", value: "Front-End Developer" },
        { key: "Team", value: "Sagepath" },
        { key: "Scope", value: "Front-end · UI/UX · Responsive" },
        { key: "Projects", value: "07" },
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
          client: "The World of Coca-Cola",
          url: "https://www.worldofcoca-cola.com/",
        },
        {
          slug: "home-depot-annual-report",
          title: "Home Depot Annual Report",
          summary: "[ADD A LINE ABOUT THIS PROJECT]",
          layout: "single",
          shots: [{ label: "Home Depot Annual Report" }],
          client: "The Home Depot",
          url: "http://www.homedepotar.com/",
        },
        { slug: "rocktenn", title: "RockTenn", client: "RockTenn", summary: "[ADD A LINE ABOUT THIS PROJECT]", layout: "single", shots: [], url: "https://www.westrock.com/" },
        {
          slug: "nes-rentals",
          title: "NES Rentals",
          client: "NES Rentals",
          summary: "[ADD A LINE ABOUT THIS PROJECT]",
          layout: "single",
          shots: [],
          url: "https://www.unitedrentals.com/our-company/press-room/press-releases/detail/united-rentals-acquire-nes-rentals",
        },
        {
          slug: "mckesson",
          title: "McKesson",
          client: "McKesson",
          summary: "[ADD A LINE ABOUT THIS PROJECT]",
          layout: "single",
          shots: [],
          url: "https://www.medtechy.com/message-boards/boards/companies/mckesson",
        },
        { slug: "best-buy", title: "Best Buy Community Forums", client: "Best Buy", summary: "A customer community forum built on Lithium.", layout: "single", shots: [], url: "https://forums.bestbuy.com/" },
        { slug: "autodesk", title: "Autodesk Community Forums", client: "Autodesk", summary: "A customer community forum built on Lithium.", layout: "single", shots: [], url: "https://forums.autodesk.com/" },
      ],
    },
  },
  {
    slug: "sapientrazorfish",
    context: "Agency",
    disciplines: "Component sites · Accessibility · In-store",
    title: "SapientRazorfish",
    client: "SapientRazorfish",
    role: "Senior Engineer L1",
    // From the current About page.
    summary:
      "Creating entirely new component-based websites, and executing accessibility audits for clients to ensure level A and AA compliance.",
    hasDetail: true,
    preview: { caption: "Client work", headline: "The North Face.", note: "6 projects inside" },
    detail: {
      specs: [
        { key: "Role", value: "Senior Engineer L1" },
        { key: "Team", value: "SapientRazorfish" },
        { key: "Scope", value: "Component sites · Accessibility · In-store" },
        { key: "Projects", value: "06" },
      ],
      statement:
        "Built component-based sites from custom designs, a cross-domain login component used across AT&T brands, and an in-store experience for Cox Enterprises with Second Story. Ran accessibility audits to Level A and AA.",
      parts: [
        { slug: "las-vegas-market", title: "Las Vegas Market", client: "Las Vegas Market", summary: "[ADD A LINE ABOUT THIS PROJECT]", layout: "single", shots: [], url: "https://www.lasvegasmarket.com/" },
        { slug: "the-north-face", title: "The North Face", client: "The North Face", summary: "[ADD A LINE ABOUT THIS PROJECT]", layout: "single", shots: [], url: "https://www.thenorthface.com/" },
        { slug: "altria-marlboro", title: "Altria / Marlboro", client: "Altria", summary: "[ADD A LINE ABOUT THIS PROJECT]", layout: "single", shots: [], url: "https://www.altria.com/en" },
        {
          slug: "cox-discovery-center",
          title: "Cox Discovery Center",
          client: "Cox Enterprises",
          summary: "An in-store experience for Cox Enterprises, built with Second Story.",
          layout: "single",
          shots: [],
          url: "https://secondstory.com/work/cox-media-group-cox-discovery-center",
        },
        { slug: "att", title: "AT&T", client: "AT&T", summary: "A cross-domain login component used across AT&T brands.", layout: "single", shots: [], url: "https://www.att.com/" },
        { slug: "valic", title: "VALIC", client: "VALIC", summary: "[ADD A LINE ABOUT THIS PROJECT]", layout: "single", shots: [], url: "https://www.valic.com/" },
      ],
    },
  },
  {
    slug: "shaw-industries",
    context: "In-house",
    disciplines: "WordPress · Mobile-first · Microsites",
    title: "Shaw Industries",
    client: "Shaw Industries",
    role: "Front-End Developer",
    // From the current About page.
    summary:
      "Developed an efficient system to manage microsites. Other projects were focused on brand support and direction.",
    hasDetail: true,
    preview: { caption: "Brand sites", headline: "Shaw Contract Group.", note: "4 projects inside" },
    detail: {
      specs: [
        { key: "Role", value: "Front-End Developer" },
        { key: "Team", value: "Shaw Industries" },
        { key: "Scope", value: "WordPress · Mobile-first · Microsites" },
        { key: "Projects", value: "04" },
      ],
      statement:
        "Web development for five commercial brands, centralized into one mobile-first WordPress installation that cut microsite update time by 40 percent.",
      parts: [
        { slug: "shaw-contract-group", title: "Shaw Contract Group", summary: "[ADD A LINE ABOUT THIS PROJECT]", layout: "single", shots: [], url: "https://www.shawcontract.com/en-us" },
        { slug: "patcraft", title: "Patcraft", client: "Patcraft", summary: "[ADD A LINE ABOUT THIS PROJECT]", layout: "single", shots: [], url: "https://www.patcraft.com/" },
        {
          slug: "shaw-hospitality-group",
          title: "Shaw Hospitality Group",
          summary: "[ADD A LINE ABOUT THIS PROJECT]",
          layout: "single",
          shots: [],
          url: "https://www.shawcontract.com/en-us/sectors/hospitality",
        },
        { slug: "shaw-floors", title: "Shaw Floors", summary: "[ADD A LINE ABOUT THIS PROJECT]", layout: "single", shots: [], url: "https://shawfloors.com/" },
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
