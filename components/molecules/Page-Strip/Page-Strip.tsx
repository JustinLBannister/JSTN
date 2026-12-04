import Stop from "@/components/atoms/Stop/Stop";
import TextLink from "@/components/atoms/Text-Link/Text-Link";
import "./page-strip.scss";

export type StripBack = { href: string; label: string; shortLabel?: string };

type PageStripProps = {
  index: string;
  title: string;
  /** Breadcrumb after the title, e.g. "Cox Communications". */
  crumb?: string;
  note?: string;
  status?: string;
  /** Back link on the right, in place of the status (project detail pages). */
  back?: StripBack;
};

export default function PageStrip({ index, title, crumb, note, status, back }: PageStripProps) {
  return (
    <div className={["jstn-page-strip", back && "jstn-page-strip--nav"].filter(Boolean).join(" ")}>
      <div className="jstn-page-strip__trail">
        <span className="jstn-page-strip__index">
          [{index}] {title}
        </span>
        {crumb && <> / {crumb}</>}
      </div>
      {note && <div className="jstn-page-strip__item">{note}</div>}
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
