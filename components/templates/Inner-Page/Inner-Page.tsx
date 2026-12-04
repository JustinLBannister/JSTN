import PageStrip, { type StripBack } from "@/components/molecules/Page-Strip/Page-Strip";
import { settings } from "@/lib/site";
import "./inner-page.scss";

type InnerPageProps = {
  index: string;
  title: string;
  /** Breadcrumb after the title (project detail pages). */
  crumb?: string;
  note?: string;
  /** Right-hand strip text; defaults to the availability note. */
  status?: string;
  /** Back link in place of the status (project detail pages). */
  back?: StripBack;
  intro: React.ReactNode;
  /** "tight" for a title with only a lead line under it (Projects). */
  introGap?: "tight";
  children: React.ReactNode;
};

// Layout for every inner page: strip, intro group (hero, specs, statement, action), sections.
export default function InnerPage({ index, title, crumb, note, status = settings.availabilityNote, back, intro, introGap, children }: InnerPageProps) {
  return (
    <div className="jstn-inner-page">
      <PageStrip index={index} title={title} crumb={crumb} note={note} status={status} back={back} />
      <div className="jstn-inner-page__content">
        <div className={["jstn-inner-page__intro", introGap && `jstn-inner-page__intro--${introGap}`].filter(Boolean).join(" ")}>
          {intro}
        </div>
        {children}
      </div>
    </div>
  );
}

export function IntroAction({ children }: { children: React.ReactNode }) {
  return <div className="jstn-inner-page__action">{children}</div>;
}
