import "./stat.scss";

type StatProps = { number: string; label: string };

// One result figure: a large number over a short muted line.
export default function Stat({ number, label }: StatProps) {
  return (
    <div className="jstn-stat">
      <p className="jstn-stat__number">{number}</p>
      <p className="jstn-stat__label">{label}</p>
    </div>
  );
}

export function StatList({ stats }: { stats: StatProps[] }) {
  return (
    <ul className="jstn-stat-list">
      {stats.map((stat) => (
        <li key={stat.number}>
          <Stat {...stat} />
        </li>
      ))}
    </ul>
  );
}
