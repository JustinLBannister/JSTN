import "./feature.scss";

type FeatureProps = {
  media: React.ReactNode;
  lead: string;
  aside?: { label: string; text: string };
  action?: React.ReactNode;
};

export default function Feature({ media, lead, aside, action }: FeatureProps) {
  return (
    <div className="jstn-feature">
      <div className="jstn-feature__media">{media}</div>
      <div className="jstn-feature__body">
        <p className="jstn-feature__lead">{lead}</p>
        {aside && (
          <div className="jstn-feature__aside">
            <h3 className="jstn-feature__aside-label">{aside.label}</h3>
            <p className="jstn-feature__aside-text">{aside.text}</p>
          </div>
        )}
        {action && <div className="jstn-feature__action">{action}</div>}
      </div>
    </div>
  );
}
