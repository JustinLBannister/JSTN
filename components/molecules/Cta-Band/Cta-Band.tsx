import Button from "@/components/atoms/Button/Button";
import "./cta-band.scss";

type CtaBandProps = { text?: string; action?: string; href?: string };

// TODO(step 9): the action opens the Start a project modal.
export default function CtaBand({
  text = "Have a project? Let’s chat.",
  action = "Start a project",
  href = "/contact",
}: CtaBandProps) {
  return (
    <div className="jstn-cta-band">
      <p className="jstn-cta-band__text">{text}</p>
      <Button href={href} className="jstn-cta-band__action">
        {action}
      </Button>
    </div>
  );
}
