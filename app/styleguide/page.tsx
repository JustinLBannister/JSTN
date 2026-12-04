import type { Metadata } from "next";
import Button from "@/components/atoms/Button/Button";
import CardGrid from "@/components/atoms/Card-Grid/Card-Grid";
import Checkbox from "@/components/atoms/Checkbox/Checkbox";
import Field from "@/components/atoms/Field/Field";
import FileDrop from "@/components/atoms/File-Drop/File-Drop";
import FormAlert from "@/components/atoms/Form-Alert/Form-Alert";
import Arrow from "@/components/atoms/Icon/Arrow";
import Chevron from "@/components/atoms/Icon/Chevron";
import Close from "@/components/atoms/Icon/Close";
import Plus from "@/components/atoms/Icon/Plus";
import Upload from "@/components/atoms/Icon/Upload";
import LegalSection from "@/components/atoms/Legal-Section/Legal-Section";
import { LinkRowList } from "@/components/atoms/Link-Row/Link-Row";
import LocalTime from "@/components/atoms/Local-Time/Local-Time";
import { PackageCardGrid } from "@/components/atoms/Package-Card/Package-Card";
import PageHero from "@/components/atoms/Page-Hero/Page-Hero";
import PriceRow from "@/components/atoms/Price-Row/Price-Row";
import SectionHeader from "@/components/atoms/Section-Header/Section-Header";
import StartProjectButton from "@/components/atoms/Start-Project-Button/Start-Project-Button";
import { StatList } from "@/components/atoms/Stat/Stat";
import Statement from "@/components/atoms/Statement/Statement";
import Stop from "@/components/atoms/Stop/Stop";
import { TagList } from "@/components/atoms/Tag/Tag";
import Testimonial from "@/components/atoms/Testimonial/Testimonial";
import TextLink from "@/components/atoms/Text-Link/Text-Link";
import Toc from "@/components/atoms/Toc/Toc";
import Confirmation from "@/components/molecules/Confirmation/Confirmation";
import CtaBand from "@/components/molecules/Cta-Band/Cta-Band";
import { ExperienceList } from "@/components/molecules/Experience-Row/Experience-Row";
import Feature from "@/components/molecules/Feature/Feature";
import Figure from "@/components/molecules/Figure/Figure";
import Gallery from "@/components/molecules/Gallery/Gallery";
import InfoCard from "@/components/molecules/Info-Card/Info-Card";
import Monogram from "@/components/molecules/Monogram/Monogram";
import NavDropdown from "@/components/molecules/Nav-Dropdown/Nav-Dropdown";
import { OfferGrid } from "@/components/molecules/Offer-Card/Offer-Card";
import { PackageList } from "@/components/molecules/Package-Row/Package-Row";
import PageStrip from "@/components/molecules/Page-Strip/Page-Strip";
import PreviewPanel from "@/components/molecules/Preview-Panel/Preview-Panel";
import Profile from "@/components/molecules/Profile/Profile";
import ReadoutPanel from "@/components/molecules/Readout-Panel/Readout-Panel";
import Section from "@/components/molecules/Section/Section";
import SpecRow from "@/components/molecules/Spec-Row/Spec-Row";
import StatusChips from "@/components/molecules/Status-Chips/Status-Chips";
import StepStrip from "@/components/molecules/Step-Strip/Step-Strip";
import TagGroup from "@/components/molecules/Tag-Group/Tag-Group";
import { Timeline } from "@/components/molecules/Timeline-Row/Timeline-Row";
import ToggleGroup from "@/components/molecules/Toggle-Group/Toggle-Group";
import Wordmark from "@/components/molecules/Wordmark/Wordmark";
import BrandGrid from "@/components/organisms/Brand-Grid/Brand-Grid";
import CaseStudy from "@/components/organisms/Case-Study/Case-Study";
import ContactForm from "@/components/organisms/Contact-Form/Contact-Form";
import DomainForm from "@/components/organisms/Domain-Form/Domain-Form";
import ProjectSection from "@/components/organisms/Project-Section/Project-Section";
import { aboutPage, experience, toolbox } from "@/lib/content/about";
import { contactPage, nextSteps } from "@/lib/content/contact";
import { domains } from "@/lib/content/domains";
import { brands, readout, stats, testimonial } from "@/lib/content/home";
import { privacy } from "@/lib/content/legal";
import { story } from "@/lib/content/philanthropy";
import { projects } from "@/lib/content/projects";
import { offers, packages, servicesPage } from "@/lib/content/services";
import { primaryNav, settings } from "@/lib/site";
import { MenuToggleDemo, ModalDemo } from "./Demos";
import "./styleguide.scss";

export const metadata: Metadata = {
  title: "Styleguide",
  robots: { index: false, follow: false },
};

// Every component, by atomic tier. Specimens mirror reference/components/*.html.
// "live" components are part of the page chrome (header, footer) and are not repeated.
type Entry = { name: string; block: string; live?: string };

const index: { tier: string; entries: Entry[] }[] = [
  {
    tier: "Atoms",
    entries: [
      { name: "Stop", block: "stop" },
      { name: "Icon", block: "(svg)" },
      { name: "Button", block: "button" },
      { name: "Start-Project-Button", block: "button" },
      { name: "Text-Link", block: "text-link" },
      { name: "Tag", block: "tag" },
      { name: "Menu-Toggle", block: "menu-toggle" },
      { name: "Local-Time", block: "(text)" },
      { name: "Page-Hero", block: "page-hero" },
      { name: "Statement", block: "statement" },
      { name: "Section-Header", block: "section-header" },
      { name: "Stat", block: "stat" },
      { name: "Testimonial", block: "testimonial" },
      { name: "Package-Card", block: "package-card" },
      { name: "Card-Grid", block: "card-grid" },
      { name: "Link-Row", block: "link-row" },
      { name: "Toc", block: "toc" },
      { name: "Legal-Section", block: "legal-section" },
      { name: "Field", block: "field" },
      { name: "Field-Error", block: "field--invalid" },
      { name: "File-Drop", block: "file-drop" },
      { name: "Checkbox", block: "checkbox" },
      { name: "Price-Row", block: "price-row" },
      { name: "Form-Alert", block: "form-alert" },
      { name: "Progress-Ruler", block: "progress-ruler", live: "under the header" },
      { name: "Footer-Wordmark", block: "footer-wordmark", live: "above the footer" },
      { name: "Skip-Link", block: "skip-link", live: "press Tab on load" },
      { name: "Requested-Path", block: "(text)", live: "on the 404 page strip" },
    ],
  },
  {
    tier: "Molecules",
    entries: [
      { name: "Wordmark", block: "wordmark" },
      { name: "Monogram", block: "monogram" },
      { name: "Toggle-Group", block: "toggle-group" },
      { name: "Nav-Dropdown", block: "nav-dropdown" },
      { name: "Status-Chips", block: "status-chips" },
      { name: "Page-Strip", block: "page-strip" },
      { name: "Section", block: "section" },
      { name: "Spec-Row", block: "spec-row" },
      { name: "Readout-Panel", block: "readout-panel" },
      { name: "Cta-Band", block: "cta-band" },
      { name: "Package-Row", block: "package-row" },
      { name: "Offer-Card", block: "offer-card" },
      { name: "Preview-Panel", block: "preview-panel" },
      { name: "Step-Strip", block: "step-strip" },
      { name: "Info-Card", block: "info-card" },
      { name: "Experience-Row", block: "experience-row" },
      { name: "Tag-Group", block: "tag-group" },
      { name: "Timeline-Row", block: "timeline-row" },
      { name: "Profile", block: "profile" },
      { name: "Feature", block: "feature" },
      { name: "Figure", block: "figure" },
      { name: "Gallery", block: "gallery" },
      { name: "Confirmation", block: "confirmation" },
    ],
  },
  {
    tier: "Organisms",
    entries: [
      { name: "Case-Study", block: "case-study" },
      { name: "Project-Section", block: "project-section" },
      { name: "Brand-Grid", block: "brand-grid" },
      { name: "Contact-Form", block: "contact-form" },
      { name: "Domain-Form", block: "domain-form" },
      { name: "Modal", block: "modal" },
      { name: "Start-Project", block: "start-project" },
      { name: "Site-Header", block: "site-header", live: "top of this page" },
      { name: "Main-Nav", block: "main-nav", live: "in the header from 1200px" },
      { name: "Mobile-Menu", block: "mobile-menu", live: "open the menu below 1200px" },
      { name: "Site-Footer", block: "site-footer", live: "bottom of this page" },
    ],
  },
  {
    tier: "Templates",
    entries: [
      { name: "Inner-Page", block: "inner-page", live: "every inner page, e.g. /about" },
      { name: "Legal-Page", block: "legal-page", live: "/privacy and /terms" },
    ],
  },
];

const slug = (name: string) => `sg-${name.toLowerCase()}`;

function Specimen({ name, note, children }: { name: string; note?: string; children: React.ReactNode }) {
  const entry = index.flatMap((group) => group.entries).find((e) => e.name === name);
  return (
    <section className="jstn-styleguide__specimen" id={slug(name)} aria-labelledby={`${slug(name)}-title`}>
      <div className="jstn-styleguide__specimen-head">
        <h3 className="jstn-styleguide__name" id={`${slug(name)}-title`}>
          {name}
        </h3>
        <span className="jstn-styleguide__block">
          .jstn-{entry?.block}
          {note && ` · ${note}`}
        </span>
      </div>
      {children}
    </section>
  );
}

function Tier({ name, children }: { name: string; children: React.ReactNode }) {
  return (
    <section className="jstn-styleguide__tier" aria-labelledby={`tier-${name}`}>
      <h2 className="jstn-styleguide__tier-title" id={`tier-${name}`}>
        {name}
      </h2>
      {children}
    </section>
  );
}

export default function Styleguide() {
  const cox = projects[0];
  const coxParts = cox.detail?.parts ?? [];
  const servicesNav = primaryNav.find((item) => item.label === "Services");
  return (
    <div className="jstn-styleguide">
      <PageHero title="Styleguide" />
      <p className="jstn-lead">
        Every component, grouped by atomic tier. Unlinked from the site. Components marked live are part of this page’s own
        header and footer.
      </p>

      <nav className="jstn-styleguide__index" aria-label="Components">
        {index.map((group) => (
          <div key={group.tier} className="jstn-styleguide__group">
            <p className="jstn-styleguide__group-title">
              {group.tier} · {group.entries.length}
            </p>
            <ul className="jstn-styleguide__list">
              {group.entries.map((entry) => (
                <li key={entry.name}>
                  {entry.live ? (
                    <span className="jstn-styleguide__live">
                      {entry.name} <span className="jstn-styleguide__live-note">live: {entry.live}</span>
                    </span>
                  ) : (
                    <a className="jstn-styleguide__link" href={`#${slug(entry.name)}`}>
                      {entry.name}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      <Tier name="Atoms">
        <Specimen name="Stop" note="--sm, --md, --lg">
          <div className="jstn-styleguide__row">
            <Stop size="sm" />
            <Stop size="md" />
            <Stop size="lg" />
          </div>
        </Specimen>
        <Specimen name="Icon" note="Arrow, Chevron, Plus, Close, Upload">
          <div className="jstn-styleguide__row jstn-styleguide__icons">
            <Arrow />
            <Arrow direction="left" />
            <Arrow direction="up-right" />
            <Chevron />
            <Plus />
            <Close />
            <Upload />
          </div>
        </Specimen>
        <Specimen name="Button" note="primary, --outline, --sm, --block">
          <div className="jstn-styleguide__row">
            <Button href="#">Start a project</Button>
            <Button href="#" variant="outline">
              See the packages
            </Button>
            <Button href="#" size="sm">
              Let&rsquo;s talk
            </Button>
          </div>
          <Button href="#" block>
            Start a project
          </Button>
        </Specimen>
        <Specimen name="Start-Project-Button" note="opens the Start a project modal">
          <div className="jstn-styleguide__row">
            <StartProjectButton />
          </div>
        </Specimen>
        <Specimen name="Text-Link" note="default, --back">
          <div className="jstn-styleguide__row">
            <TextLink href="#">Learn more</TextLink>
            <TextLink href="#" back>
              All projects
            </TextLink>
          </div>
        </Specimen>
        <Specimen name="Tag">
          <TagList label="Example tags" items={["WordPress CMS", "Fully responsive", "Google Analytics", "UI/UX"]} />
        </Specimen>
        <Specimen name="Menu-Toggle" note="tap to fold into an X">
          <MenuToggleDemo />
        </Specimen>
        <Specimen name="Local-Time" note="live clock">
          <p className="jstn-label">
            {settings.city} <LocalTime timeZone={settings.timeZone} />
          </p>
        </Specimen>
        <Specimen name="Page-Hero" note="default, --home, --project, --legal, --error">
          <PageHero title="Page title" />
        </Specimen>
        <Specimen name="Statement">
          <Statement>{servicesPage.statement}</Statement>
        </Specimen>
        <Specimen name="Section-Header">
          <SectionHeader index="01" title="Section title" note="Fig. 01 · Note" />
        </Specimen>
        <Specimen name="Stat">
          <StatList stats={stats} />
        </Specimen>
        <Specimen name="Testimonial">
          <Testimonial {...testimonial} />
        </Specimen>
        <Specimen name="Package-Card">
          <PackageCardGrid packages={packages} />
        </Specimen>
        <Specimen name="Card-Grid" note="lays out Info-Cards and Offer-Cards">
          <CardGrid>
            {nextSteps.map((step) => (
              <InfoCard key={step.title} {...step} />
            ))}
          </CardGrid>
        </Specimen>
        <Specimen name="Link-Row">
          <LinkRowList
            rows={[
              { href: `mailto:${settings.email}`, label: "Email", value: settings.email, note: "Best for project details" },
              { href: settings.linkedinUrl, label: "LinkedIn", value: settings.linkedinHandle, note: "Background and experience" },
            ]}
          />
        </Specimen>
        <Specimen name="Toc">
          <div className="jstn-styleguide__narrow">
            <Toc items={privacy.sections.slice(0, 4)} />
          </div>
        </Specimen>
        <Specimen name="Legal-Section">
          <LegalSection id="sg-legal-example" index={0} title={privacy.sections[0].title}>
            <p>{privacy.sections[0].body[0]}</p>
          </LegalSection>
        </Specimen>
        <Specimen name="Field" note="input, --textarea">
          <div className="jstn-styleguide__form">
            <Field id="sg-name" label="01 · Your name" required placeholder="First Last" />
            <Field id="sg-message" label="04 · Brief message" required multiline rows={3} />
          </div>
        </Specimen>
        <Specimen name="Field-Error" note="state of Field">
          <div className="jstn-styleguide__form">
            <Field id="sg-email" label="Email address" required type="email" error="Enter a full email address, like name@example.com." />
          </div>
        </Specimen>
        <Specimen name="File-Drop" note="--drag-over">
          <div className="jstn-styleguide__form">
            <FileDrop id="sg-brief" label="Upload your project brief" />
          </div>
        </Specimen>
        <Specimen name="Checkbox">
          <Checkbox id="sg-agree" label="I have read and agreed to the terms" />
        </Specimen>
        <Specimen name="Price-Row">
          <div className="jstn-styleguide__narrow">
            <PriceRow label="Initial consultation charge" amount="$125.00" />
          </div>
        </Specimen>
        <Specimen name="Form-Alert">
          <FormAlert>3 fields need attention before this can be sent.</FormAlert>
        </Specimen>
      </Tier>

      <Tier name="Molecules">
        <Specimen name="Wordmark" note="default, --sm, --on-light, --intro (homepage load)">
          <div className="jstn-styleguide__row">
            <Wordmark />
            <Wordmark size="sm" />
          </div>
          <div className="jstn-styleguide__row jstn-styleguide__light">
            <Wordmark onLight />
          </div>
        </Specimen>
        <Specimen name="Monogram" note="default, --on-light">
          <div className="jstn-styleguide__row">
            <Monogram />
            <div className="jstn-styleguide__light">
              <Monogram onLight />
            </div>
          </div>
        </Specimen>
        <Specimen name="Toggle-Group">
          <ToggleGroup
            label="Sort brands"
            options={[
              { value: "category", label: "By category" },
              { value: "az", label: "A to Z" },
            ]}
          />
        </Specimen>
        <Specimen name="Nav-Dropdown" note="shown open">
          {servicesNav?.children && (
            <div className="jstn-styleguide__dropdown">
              <NavDropdown
                id="sg-dropdown"
                open
                items={servicesNav.children}
                all={{ label: servicesNav.allLabel ?? "All", href: servicesNav.href }}
              />
            </div>
          )}
        </Specimen>
        <Specimen name="Status-Chips" note="row, --grid, --responsive">
          <StatusChips
            chips={[
              { tag: "Role", value: settings.role },
              { tag: "Availability", value: settings.availability },
              { tag: "Experience", value: settings.experience },
              { tag: "Local time", city: settings.city, timeZone: settings.timeZone },
            ]}
          />
          <div className="jstn-styleguide__narrow">
            <StatusChips
              layout="grid"
              chips={[
                { tag: "Availability", value: settings.availability },
                { tag: "Local time", city: settings.city, timeZone: settings.timeZone },
              ]}
            />
          </div>
        </Specimen>
        <Specimen name="Page-Strip" note="default, --nav, --compact">
          <PageStrip index="04" title="Projects" note="Selected work" status={settings.availabilityNote} />
          <PageStrip
            index="04"
            title="Projects"
            crumb="Cox Communications"
            note="Project 01 of 02"
            back={{ href: "/projects", label: "All projects", shortLabel: "All" }}
          />
          <PageStrip title="Legal" note="Privacy policy" end="Last updated [DATE]" compact />
        </Specimen>
        <Specimen name="Section" note="Section-Header plus content; --gap-sm, --gap-lg, --gap-xl">
          <Section index="01" title="Section title" note="Fig. 01">
            <p className="jstn-prose">Section content sits here.</p>
          </Section>
        </Specimen>
        <Specimen name="Spec-Row" note="cells from 700px, a list on phones">
          <SpecRow specs={servicesPage.specs} label="Example specs" />
        </Specimen>
        <Specimen name="Readout-Panel">
          <div className="jstn-styleguide__narrow">
            <ReadoutPanel title={readout.title} status={settings.availabilityNote} rows={readout.rows} />
          </div>
        </Specimen>
        <Specimen name="Cta-Band">
          <CtaBand />
        </Specimen>
        <Specimen name="Package-Row">
          <PackageList packages={packages.slice(0, 1)} />
        </Specimen>
        <Specimen name="Offer-Card">
          <OfferGrid offers={offers} />
        </Specimen>
        <Specimen name="Preview-Panel">
          <PreviewPanel caption="Fig. 01 · iPad remote" headline="Retail 3.0 Store Experience." note="3 projects inside" />
        </Specimen>
        <Specimen name="Step-Strip">
          <div className="jstn-styleguide__narrow">
            <StepStrip />
          </div>
        </Specimen>
        <Specimen name="Info-Card" note="default, --large">
          <CardGrid>
            <InfoCard {...nextSteps[0]} />
            <InfoCard {...nextSteps[1]} large />
          </CardGrid>
        </Specimen>
        <Specimen name="Experience-Row">
          <ExperienceList items={experience.slice(0, 2)} />
        </Specimen>
        <Specimen name="Tag-Group">
          <ul className="jstn-styleguide__plain">
            <TagGroup label={toolbox[0].label} items={toolbox[0].items} />
          </ul>
        </Specimen>
        <Specimen name="Timeline-Row">
          <Timeline entries={story.slice(0, 2)} />
        </Specimen>
        <Specimen name="Profile">
          <Profile {...aboutPage.profile} />
        </Specimen>
        <Specimen name="Feature">
          <Feature
            media={<Figure label="Fig. 01 · Specimen" note="[Photo]" ratio="4:3" placeholder="Photo needed" />}
            lead="A figure beside a lead paragraph, with an optional aside and action."
            aside={{ label: "Aside", text: "Short supporting text." }}
            action={<Button href="#">Learn more</Button>}
          />
        </Specimen>
        <Specimen name="Figure" note="16:9, 4:3, 3:4, 1:1; placeholder when there is no image">
          <div className="jstn-styleguide__figures">
            <Figure label="16:9" placeholder="Image needed" />
            <Figure label="4:3" ratio="4:3" placeholder="Image needed" />
            <Figure label="3:4" ratio="3:4" placeholder="Image needed" />
            <Figure label="1:1" ratio="1:1" placeholder="Image needed" />
          </div>
        </Specimen>
        <Specimen name="Gallery" note="--cols-3, --cols-4, --single">
          <Gallery name="Discover Cox App" layout="tall" shots={coxParts[1]?.shots ?? []} />
        </Specimen>
        <Specimen name="Confirmation" note="shown in the modal after a successful send">
          <Confirmation
            text="I’ll read your brief and get back to you within 24 hours. A copy is on its way to your inbox."
            rows={[
              { key: "Project", value: "[PROJECT NAME]" },
              { key: "Initial consultation", value: "$125.00" },
              { key: "Reply", value: settings.replyTime },
            ]}
          />
        </Specimen>
      </Tier>

      <Tier name="Organisms">
        <Specimen name="Case-Study">
          <CaseStudy project={cox} index={0} total={projects.length} />
        </Specimen>
        <Specimen name="Project-Section">
          {coxParts[2] && <ProjectSection part={coxParts[2]} index={2} href={`/projects/${cox.slug}/${coxParts[2].slug}`} />}
        </Specimen>
        <Specimen name="Brand-Grid" note="--by-category, --a-to-z">
          <BrandGrid brands={brands} />
        </Specimen>
        <Specimen name="Contact-Form">
          <div className="jstn-styleguide__form">
            <ContactForm packageOptions={contactPage.packageOptions} />
          </div>
        </Specimen>
        <Specimen name="Domain-Form" note="domain choice sets the total">
          <div className="jstn-styleguide__form">
            <DomainForm domains={domains} />
          </div>
        </Specimen>
        <Specimen name="Modal">
          <div className="jstn-styleguide__row">
            <ModalDemo />
          </div>
        </Specimen>
        <Specimen name="Start-Project" note="the Modal with the brief form">
          <div className="jstn-styleguide__row">
            <StartProjectButton>Open Start a project</StartProjectButton>
          </div>
        </Specimen>
      </Tier>
    </div>
  );
}
