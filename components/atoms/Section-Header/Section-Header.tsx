import "./section-header.scss";

type SectionHeaderProps = { index: string; title: string; note?: string; id?: string };

export default function SectionHeader({ index, title, note, id }: SectionHeaderProps) {
  return (
    <div className="jstn-section-header">
      <h2 className="jstn-section-header__title" id={id}>
        [{index}] {title}
      </h2>
      {note && <p className="jstn-section-header__note">{note}</p>}
    </div>
  );
}
