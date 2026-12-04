import "./info-card.scss";

export type InfoCardData = { meta?: string; metaEnd?: string; title: string; body: React.ReactNode };

export default function InfoCard({ meta, metaEnd, title, body }: InfoCardData) {
  return (
    <li className="jstn-info-card">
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
