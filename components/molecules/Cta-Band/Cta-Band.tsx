import Button from "@/components/atoms/Button/Button";
import StartProjectButton from "@/components/atoms/Start-Project-Button/Start-Project-Button";
import "./cta-band.scss";

type CtaBandProps = { text?: string; action?: string; /** Link elsewhere instead of opening Start a project. */ href?: string };

// Closing line and a primary button. By default the button opens the Start a project modal.
export default function CtaBand({ text = "Have a project? Let’s chat.", action = "Start a project", href }: CtaBandProps) {
  return (
    <div className="jstn-cta-band">
      <p className="jstn-cta-band__text">{text}</p>
      {href ? (
        <Button href={href} className="jstn-cta-band__action">
          {action}
        </Button>
      ) : (
        <StartProjectButton className="jstn-cta-band__action">{action}</StartProjectButton>
      )}
    </div>
  );
}
