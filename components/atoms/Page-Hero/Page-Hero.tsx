import "./page-hero.scss";

type PageHeroProps = {
  title: string;
  mark?: "." | "?";
  /** home: larger greeting. project: long client names. legal: Privacy and Terms. error: "404.". */
  size?: "home" | "project" | "legal" | "error";
  /** Start of the title that sits on its own line ("Hello," on the homepage). */
  breakAfter?: string;
};

export default function PageHero({ title, mark = ".", size, breakAfter }: PageHeroProps) {
  return (
    <h1 className={["jstn-page-hero", size && `jstn-page-hero--${size}`].filter(Boolean).join(" ")}>
      {breakAfter && title.startsWith(breakAfter) ? (
        <>
          {breakAfter}
          <br />
          {title.slice(breakAfter.length).trimStart()}
        </>
      ) : (
        title
      )}
      <span className="jstn-page-hero__stop">{mark}</span>
    </h1>
  );
}
