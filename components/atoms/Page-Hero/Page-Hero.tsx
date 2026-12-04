import "./page-hero.scss";

type PageHeroProps = {
  title: string;
  mark?: "." | "?";
  /** "home" for the larger home greeting, "project" for the smaller project detail title. */
  size?: "home" | "project";
};

export default function PageHero({ title, mark = ".", size }: PageHeroProps) {
  return (
    <h1 className={["jstn-page-hero", size && `jstn-page-hero--${size}`].filter(Boolean).join(" ")}>
      {title}
      <span className="jstn-page-hero__stop">{mark}</span>
    </h1>
  );
}
