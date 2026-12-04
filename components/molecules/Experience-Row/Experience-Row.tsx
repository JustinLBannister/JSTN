import { TagList } from "@/components/atoms/Tag/Tag";
import type { Experience } from "@/lib/content/about";
import "./experience-row.scss";

export default function ExperienceRow({ item }: { item: Experience }) {
  const dates = item.end === undefined ? item.start : `${item.start} – ${item.end ?? "Present"}`;
  return (
    <li className="jstn-experience-row">
      <div className="jstn-experience-row__head">
        <p className="jstn-experience-row__dates">{dates}</p>
        <h3 className="jstn-experience-row__employer">{item.employer}</h3>
        <p className="jstn-experience-row__role">{item.role}</p>
      </div>
      <div className="jstn-experience-row__body">
        <p className="jstn-experience-row__summary">{item.summary}</p>
        {item.clients && <TagList items={item.clients} label={`${item.employer} clients`} />}
      </div>
    </li>
  );
}

export function ExperienceList({ items }: { items: Experience[] }) {
  return (
    <ul className="jstn-experience-list">
      {items.map((item) => (
        <ExperienceRow key={`${item.employer}-${item.start}`} item={item} />
      ))}
    </ul>
  );
}
