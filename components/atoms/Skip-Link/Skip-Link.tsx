import "./skip-link.scss";

export default function SkipLink({ target = "main" }: { target?: string }) {
  return (
    <a className="jstn-skip-link" href={`#${target}`}>
      Skip to content
    </a>
  );
}
