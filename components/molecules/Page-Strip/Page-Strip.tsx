import Stop from "@/components/atoms/Stop/Stop";
import "./page-strip.scss";

type PageStripProps = { index: string; title: string; note?: string; status?: string };

export default function PageStrip({ index, title, note, status }: PageStripProps) {
  return (
    <div className="jstn-page-strip">
      <div className="jstn-page-strip__index">
        [{index}] {title}
      </div>
      {note && <div className="jstn-page-strip__item">{note}</div>}
      {status && (
        <div className="jstn-page-strip__status">
          <Stop size="sm" />
          <span>{status}</span>
        </div>
      )}
    </div>
  );
}
