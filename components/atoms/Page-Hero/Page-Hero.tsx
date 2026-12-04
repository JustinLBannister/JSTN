import "./page-hero.scss";

type PageHeroProps = { title: string; mark?: "." | "?"; home?: boolean };

export default function PageHero({ title, mark = ".", home }: PageHeroProps) {
  return (
    <h1 className={["jstn-page-hero", home && "jstn-page-hero--home"].filter(Boolean).join(" ")}>
      {title}
      <span className="jstn-page-hero__stop">{mark}</span>
    </h1>
  );
}
