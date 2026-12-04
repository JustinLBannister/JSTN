import "./timeline-row.scss";

export type TimelineEntry = { when: string; title: string; body: string };

export default function TimelineRow({ when, title, body }: TimelineEntry) {
  return (
    <li className="jstn-timeline-row">
      <div className="jstn-timeline-row__head">
        <p className="jstn-timeline-row__when">{when}</p>
        <h3 className="jstn-timeline-row__title">{title}</h3>
      </div>
      <p className="jstn-timeline-row__body">{body}</p>
    </li>
  );
}

export function Timeline({ entries }: { entries: TimelineEntry[] }) {
  return (
    <ol className="jstn-timeline">
      {entries.map((entry) => (
        <TimelineRow key={entry.title} {...entry} />
      ))}
    </ol>
  );
}
