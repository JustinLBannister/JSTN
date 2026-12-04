import "./tag.scss";

export default function Tag({ children }: { children: React.ReactNode }) {
  return <span className="jstn-tag">{children}</span>;
}

export function TagList({ items, label }: { items: string[]; label?: string }) {
  return (
    <ul className="jstn-tag-list" aria-label={label}>
      {items.map((item) => (
        <li key={item}>
          <Tag>{item}</Tag>
        </li>
      ))}
    </ul>
  );
}
