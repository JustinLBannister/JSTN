import Arrow from "@/components/atoms/Icon/Arrow";
import "./link-row.scss";

export type LinkRowData = { href: string; label: string; value: string; note: string };

// A full-width link: label, value, note and an arrow, between hairlines.
// External links open in a new tab and point up-right; site links point right.
export default function LinkRow({ href, label, value, note }: LinkRowData) {
  const external = href.startsWith("http");
  return (
    <a className="jstn-link-row" href={href} {...(external && { target: "_blank", rel: "noreferrer" })}>
      <span className="jstn-link-row__label">{label}</span>
      <span className="jstn-link-row__value">{value}</span>
      <span className="jstn-link-row__note">{note}</span>
      <Arrow className="jstn-link-row__arrow" direction={external ? "up-right" : "right"} />
    </a>
  );
}

export function LinkRowList({ rows }: { rows: LinkRowData[] }) {
  return (
    <ul className="jstn-link-row-list">
      {rows.map((row) => (
        <li key={row.href}>
          <LinkRow {...row} />
        </li>
      ))}
    </ul>
  );
}
