import LocalTime from "@/components/atoms/Local-Time/Local-Time";
import "./status-chips.scss";

export type StatusChip = { tag: string; value?: string; timeZone?: string; city?: string };

type StatusChipsProps = {
  chips: StatusChip[];
  /** grid: always 2 by 2. responsive: 2 by 2 on phones, one row from sm. */
  layout?: "row" | "grid" | "responsive";
  label?: string;
};

// A chip with timeZone shows a live clock: "<city> <time>".
export default function StatusChips({ chips, layout = "row", label = "Status" }: StatusChipsProps) {
  return (
    <dl className={["jstn-status-chips", layout !== "row" && `jstn-status-chips--${layout}`].filter(Boolean).join(" ")} aria-label={label}>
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
