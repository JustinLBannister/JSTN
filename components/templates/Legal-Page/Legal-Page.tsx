import LegalSection from "@/components/atoms/Legal-Section/Legal-Section";
import PageHero from "@/components/atoms/Page-Hero/Page-Hero";
import Toc from "@/components/atoms/Toc/Toc";
import InnerPage from "@/components/templates/Inner-Page/Inner-Page";
import type { LegalPageData } from "@/lib/content/legal";
import "./legal-page.scss";

// Privacy and Terms: hero, then the Toc beside a column of Legal-Sections.
export default function LegalPage({ page }: { page: LegalPageData }) {
  return (
    <InnerPage
      title="Legal"
      note={page.title}
      end={`Last updated ${page.updated}`}
      compactStrip
      gap="tight"
      intro={<PageHero title={page.title} size="legal" />}
    >
      <div className="jstn-legal-page">
        <div className="jstn-legal-page__toc">
          <Toc items={page.sections} />
        </div>
        <div className="jstn-legal-page__sections">
          {page.sections.map((section, index) => (
            <LegalSection key={section.id} id={section.id} index={index} title={section.title}>
              {section.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </LegalSection>
          ))}
        </div>
      </div>
    </InnerPage>
  );
}
