import PageStrip, { type StripBack } from "@/components/molecules/Page-Strip/Page-Strip";
import { settings } from "@/lib/site";
import "./inner-page.scss";

type InnerPageProps = {
  index?: string;
  title: string;
  /** Breadcrumb after the title (project detail pages). */
  crumb?: string;
  note?: string;
  /** Right-hand strip text; defaults to the availability note. */
  status?: string;
  /** Back link in place of the status (project detail pages). */
  back?: StripBack;
  /** Plain right-hand strip text in place of the status. */
  end?: React.ReactNode;
  /** Hide the end text on phones. */
  endFromSm?: boolean;
  /** Hide the strip's note on phones. */
  compactStrip?: boolean;
  /** Spacing between sections: "tight" for Legal and 404 (40px phones, 56px from sm). */
  gap?: "tight";
  intro: React.ReactNode;
  /** "tight" for a title with only a lead line under it (Projects). */
  introGap?: "tight" | "snug";
  children?: React.ReactNode;
};

// Layout for every inner page: strip, intro group (hero, specs, statement, action), sections.
export default function InnerPage({ index, title, crumb, note, status = settings.availabilityNote, back, end, endFromSm, compactStrip, gap, intro, introGap, children }: InnerPageProps) {
  return (
    <div className={["jstn-inner-page", gap && `jstn-inner-page--${gap}`].filter(Boolean).join(" ")}>
      <PageStrip
        index={index}
        title={title}
        crumb={crumb}
        note={note}
        status={end ? undefined : status}
        back={back}
        end={end}
        endFromSm={endFromSm}
        compact={compactStrip}
      />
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
