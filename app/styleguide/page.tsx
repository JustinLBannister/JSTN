import type { Metadata } from "next";
import Button from "@/components/atoms/Button/Button";
import Monogram from "@/components/molecules/Monogram/Monogram";
import Stop from "@/components/atoms/Stop/Stop";
import { TagList } from "@/components/atoms/Tag/Tag";
import TextLink from "@/components/atoms/Text-Link/Text-Link";
import ToggleGroup from "@/components/molecules/Toggle-Group/Toggle-Group";
import Wordmark from "@/components/molecules/Wordmark/Wordmark";
import "./styleguide.scss";

export const metadata: Metadata = {
  title: "Styleguide",
  robots: { index: false, follow: false },
};

// Specimens mirror reference/components/*.html.
export default function Styleguide() {
  return (
    <main className="jstn-styleguide">
      <h1 className="jstn-label jstn-label--muted">Styleguide · built components</h1>

      <section className="jstn-styleguide__section" aria-labelledby="sg-brand">
        <h2 id="sg-brand" className="jstn-label jstn-label--muted">Wordmark · Monogram · Stop</h2>
        <div className="jstn-styleguide__row">
          <Wordmark />
          <Wordmark size="sm" />
          <Monogram />
        </div>
        <div className="jstn-styleguide__row jstn-styleguide__light">
          <Wordmark onLight />
          <Monogram onLight />
        </div>
        <div className="jstn-styleguide__row">
          <Stop size="sm" />
          <Stop size="md" />
          <Stop size="lg" />
        </div>
      </section>

      <section className="jstn-styleguide__section" aria-labelledby="sg-button">
        <h2 id="sg-button" className="jstn-label jstn-label--muted">Button</h2>
        <div className="jstn-styleguide__row">
          <Button href="#">Start a project</Button>
          <Button href="#" variant="outline">See the packages</Button>
          <Button href="#" size="sm">Let&rsquo;s talk</Button>
        </div>
        <Button href="#" block>Start a project</Button>
      </section>

      <section className="jstn-styleguide__section" aria-labelledby="sg-link">
        <h2 id="sg-link" className="jstn-label jstn-label--muted">Text-Link</h2>
        <div className="jstn-styleguide__row">
          <TextLink href="#">Learn more</TextLink>
          <TextLink href="#" back>All projects</TextLink>
        </div>
      </section>

      <section className="jstn-styleguide__section" aria-labelledby="sg-tag">
        <h2 id="sg-tag" className="jstn-label jstn-label--muted">Tag</h2>
        <TagList label="Example tags" items={["WordPress CMS", "Fully responsive", "Google Analytics", "Coca-Cola", "UI/UX"]} />
      </section>

      <section className="jstn-styleguide__section" aria-labelledby="sg-toggle">
        <h2 id="sg-toggle" className="jstn-label jstn-label--muted">Toggle-Group</h2>
        <ToggleGroup
          label="Sort brands"
          options={[
            { value: "category", label: "By category" },
            { value: "az", label: "A to Z" },
          ]}
        />
      </section>
    </main>
  );
}
