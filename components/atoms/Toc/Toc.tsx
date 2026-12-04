import "./toc.scss";

export type TocItem = { id: string; title: string };

// "On this page" links for Legal pages, numbered 01, 02, ...
export default function Toc({ items }: { items: TocItem[] }) {
  return (
    <nav className="jstn-toc" aria-label="On this page">
      <ol className="jstn-toc__list">
        {items.map((item, index) => (
          <li key={item.id}>
            <a className="jstn-toc__link" href={`#${item.id}`}>
              <span className="jstn-toc__index">{String(index + 1).padStart(2, "0")}</span>
              <span>{item.title}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
