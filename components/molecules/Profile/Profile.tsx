import Figure from "@/components/molecules/Figure/Figure";
import portrait from "@/public/img/Justin-Portrait-Square.jpg";
import "./profile.scss";

type ProfileProps = { lead: string; text: string; caption: string; place: string };

export default function Profile({ lead, text, caption, place }: ProfileProps) {
  return (
    <div className="jstn-profile">
      <div className="jstn-profile__figure">
        <Figure
          src={portrait}
          alt="Portrait of Justin L. Bannister"
          label={caption}
          note={place}
          ratio="1:1"
          sizes="(min-width: 700px) 400px, 100vw"
        />
      </div>
      <div className="jstn-profile__bio">
        <p className="jstn-profile__lead">{lead}</p>
        <p className="jstn-profile__text">{text}</p>
      </div>
    </div>
  );
}
