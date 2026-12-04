import Gallery from "@/components/molecules/Gallery/Gallery";
import type { ProjectPart } from "@/lib/content/projects";
import "./project-section.scss";

type ProjectSectionProps = { part: ProjectPart; index: number };

// One project inside a project detail page: label line, title beside summary, then its gallery.
export default function ProjectSection({ part, index }: ProjectSectionProps) {
  const number = String(index + 1).padStart(2, "0");
  const count = part.shots.length;
  const unit = part.shots.every((shot) => shot.video) ? "video" : part.layout === "single" ? "image" : "screen";
  const titleId = `project-${number}-title`;
  return (
    <section className="jstn-project-section" aria-labelledby={titleId}>
      <div className="jstn-project-section__label">
        <span>[{number}] Project</span>
        <span className="jstn-project-section__fig">
          Fig. {number} · {count} {unit}
          {count === 1 ? "" : "s"}
        </span>
      </div>
      <div className="jstn-project-section__head">
        <h2 className="jstn-project-section__title" id={titleId}>
          {part.title}
        </h2>
        <p className="jstn-project-section__summary">{part.summary}</p>
      </div>
      <Gallery layout={part.layout} shots={part.shots} name={part.title} />
    </section>
  );
}
