import { TagList } from "@/components/atoms/Tag/Tag";
import "./tag-group.scss";

export default function TagGroup({ label, items }: { label: string; items: string[] }) {
  return (
    <li className="jstn-tag-group">
      <h3 className="jstn-tag-group__label">{label}</h3>
      <TagList items={items} label={label} />
    </li>
  );
}
