import "./info-card.scss";

export type InfoCardData = { meta?: string; metaEnd?: string; title: string; body: React.ReactNode; large?: boolean };

export default function InfoCard({ meta, metaEnd, title, body, large }: InfoCardData) {
  return (
    <li className={["jstn-info-card", large && "jstn-info-card--large"].filter(Boolean).join(" ")}>
      {(meta || metaEnd) && (
        <p className="jstn-info-card__meta">
          <span>{meta}</span>
          {metaEnd && <span>{metaEnd}</span>}
        </p>
      )}
      <h3 className="jstn-info-card__title">{title}</h3>
      <p className="jstn-info-card__body">{body}</p>
    </li>
  );
}
