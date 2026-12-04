import Button from "@/components/atoms/Button/Button";
import PreviewPanel from "@/components/molecules/Preview-Panel/Preview-Panel";
import StepStrip from "@/components/molecules/Step-Strip/Step-Strip";
import type { Project } from "@/lib/content/projects";
import "./case-study.scss";

type CaseStudyProps = { project: Project; index: number; total: number };

export default function CaseStudy({ project, index, total }: CaseStudyProps) {
  const number = String(index + 1).padStart(2, "0");
  const titleId = `${project.slug}-title`;
  return (
    <article id={project.slug} className="jstn-case-study" aria-labelledby={titleId}>
      <div className="jstn-case-study__info">
        <div className="jstn-case-study__number-row">
          <span className="jstn-case-study__number">{number}</span>
          <span className="jstn-case-study__count">of {String(total).padStart(2, "0")}</span>
        </div>
        <p className="jstn-case-study__meta">
          <span>
            {number} / {project.context}
          </span>
          <span>{project.disciplines}</span>
        </p>
        <div className="jstn-case-study__heading">
          <h2 className="jstn-case-study__title" id={titleId}>
            {project.title}
          </h2>
          <p className="jstn-case-study__role">
            {project.client} · {project.role}
          </p>
        </div>
        <p className="jstn-case-study__summary">{project.summary}</p>
        {project.hasDetail && (
          <div className="jstn-case-study__action">
            <Button href={`/projects/${project.slug}`}>View project</Button>
          </div>
        )}
        <StepStrip className="jstn-case-study__steps" />
      </div>
      <PreviewPanel
        className="jstn-case-study__preview"
        caption={`Fig. ${number} · ${project.preview.caption}`}
        headline={project.preview.headline}
        note={project.preview.note}
      />
    </article>
  );
}
