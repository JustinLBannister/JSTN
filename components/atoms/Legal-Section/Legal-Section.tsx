import "./legal-section.scss";

type LegalSectionProps = { id: string; index: number; title: string; children: React.ReactNode };

// One numbered part of a Legal page. Body is plain paragraphs.
export default function LegalSection({ id, index, title, children }: LegalSectionProps) {
  return (
    <section id={id} className="jstn-legal-section" aria-labelledby={`${id}-title`}>
      <p className="jstn-legal-section__index">{String(index + 1).padStart(2, "0")}</p>
      <h2 className="jstn-legal-section__title" id={`${id}-title`}>
        {title}
      </h2>
      <div className="jstn-legal-section__body">{children}</div>
    </section>
  );
}
