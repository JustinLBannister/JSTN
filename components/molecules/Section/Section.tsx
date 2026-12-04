import SectionHeader from "@/components/atoms/Section-Header/Section-Header";
import "./section.scss";

type SectionProps = {
  index: string;
  title: string;
  note?: string;
  id?: string;
  gap?: "sm" | "md" | "xl" | "lg";
  children: React.ReactNode;
};

export default function Section({ index, title, note, id, gap = "md", children }: SectionProps) {
  const headingId = `${id ?? `section-${index}`}-title`;
  return (
    <section
      id={id}
      className={["jstn-section", gap !== "md" && `jstn-section--gap-${gap}`].filter(Boolean).join(" ")}
      aria-labelledby={headingId}
    >
      <SectionHeader index={index} title={title} note={note} id={headingId} />
      {children}
    </section>
  );
}
