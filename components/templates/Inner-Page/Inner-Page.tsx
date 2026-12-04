import PageStrip from "@/components/molecules/Page-Strip/Page-Strip";
import { settings } from "@/lib/site";
import "./inner-page.scss";

type InnerPageProps = {
  index: string;
  title: string;
  note?: string;
  intro: React.ReactNode;
  children: React.ReactNode;
};

// Layout for every inner page: strip, intro group (hero, specs, statement, action), sections.
export default function InnerPage({ index, title, note, intro, children }: InnerPageProps) {
  return (
    <div className="jstn-inner-page">
      <PageStrip index={index} title={title} note={note} status={settings.availabilityNote} />
      <div className="jstn-inner-page__content">
        <div className="jstn-inner-page__intro">{intro}</div>
        {children}
      </div>
    </div>
  );
}

export function IntroAction({ children }: { children: React.ReactNode }) {
  return <div className="jstn-inner-page__action">{children}</div>;
}
