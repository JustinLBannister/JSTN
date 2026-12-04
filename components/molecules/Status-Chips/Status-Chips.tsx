import LocalTime from "@/components/atoms/Local-Time/Local-Time";
import "./status-chips.scss";

export type StatusChip = { tag: string; value?: string; timeZone?: string; city?: string };

type StatusChipsProps = { chips: StatusChip[]; grid?: boolean; label?: string };

// A chip with timeZone shows a live clock: "<city> <time>".
export default function StatusChips({ chips, grid, label = "Status" }: StatusChipsProps) {
  return (
    <dl className={["jstn-status-chips", grid && "jstn-status-chips--grid"].filter(Boolean).join(" ")} aria-label={label}>
      {chips.map((chip) => (
        <div key={chip.tag} className="jstn-status-chips__chip">
          <dt className="jstn-status-chips__tag">{chip.tag}</dt>
          <dd className="jstn-status-chips__value">
            {chip.timeZone ? (
              <>
                {chip.city} <LocalTime timeZone={chip.timeZone} />
              </>
            ) : (
              chip.value
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
