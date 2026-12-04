import Stop from "@/components/atoms/Stop/Stop";
import TextLink from "@/components/atoms/Text-Link/Text-Link";
import "./page-strip.scss";

export type StripBack = { href: string; label: string; shortLabel?: string };

type PageStripProps = {
  /** "04" renders "[04] Projects". Leave out for pages outside the nav (Legal, Error 404). */
  index?: string;
  title: string;
  /** Breadcrumb after the title, e.g. "Cox Communications". */
  crumb?: string;
  note?: string;
  status?: string;
  /** Back link on the right, in place of the status (project detail pages). */
  back?: StripBack;
  /** Plain right-hand text with no stop, in place of the status ("Last updated [DATE]"). */
  end?: React.ReactNode;
  /** Hide the note on phones. */
  compact?: boolean;
  /** Hide the end text on phones (404's requested address). */
  endFromSm?: boolean;
};

export default function PageStrip({ index, title, crumb, note, status, back, end, compact, endFromSm }: PageStripProps) {
  return (
    <div
      className={["jstn-page-strip", back && "jstn-page-strip--nav", (compact || back) && "jstn-page-strip--compact"]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="jstn-page-strip__trail">
        <span className="jstn-page-strip__index">
          {index ? `[${index}] ${title}` : title}
        </span>
        {crumb && <> / {crumb}</>}
      </div>
      {note && <div className="jstn-page-strip__item">{note}</div>}
      {end && (
        <div className={["jstn-page-strip__end", endFromSm && "jstn-page-strip__end--from-sm"].filter(Boolean).join(" ")}>
          {end}
        </div>
      )}
      {back ? (
        <TextLink href={back.href} back className="jstn-page-strip__back">
          {back.shortLabel ? (
            <>
              <span className="jstn-page-strip__back-short" aria-hidden="true">
                {back.shortLabel}
              </span>
              <span className="jstn-page-strip__back-full">{back.label}</span>
            </>
          ) : (
            back.label
          )}
        </TextLink>
      ) : (
        status && (
          <div className="jstn-page-strip__status">
            <Stop size="sm" />
            <span>{status}</span>
          </div>
        )
      )}
    </div>
  );
}
