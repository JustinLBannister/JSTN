import Link from "next/link";
import Arrow from "../Icons/Arrow";
import "./text-link.css";

type TextLinkProps = { href: string; children: React.ReactNode; back?: boolean; className?: string };

export default function TextLink({ href, children, back, className }: TextLinkProps) {
  const classes = ["text-link", back && "text-link--back", className].filter(Boolean).join(" ");
  return (
    <Link className={classes} href={href}>
      {back && <Arrow className="text-link__arrow" direction="left" />}
      <span>{children}</span>
    </Link>
  );
}
