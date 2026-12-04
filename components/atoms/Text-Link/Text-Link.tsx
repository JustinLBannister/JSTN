import Link from "next/link";
import Arrow from "@/components/atoms/Icon/Arrow";
import "./text-link.scss";

type TextLinkProps = { href: string; children: React.ReactNode; back?: boolean; className?: string };

export default function TextLink({ href, children, back, className }: TextLinkProps) {
  const classes = ["jstn-text-link", back && "jstn-text-link--back", className].filter(Boolean).join(" ");
  return (
    <Link className={classes} href={href}>
      {back && <Arrow className="jstn-text-link__arrow" direction="left" />}
      <span>{children}</span>
    </Link>
  );
}
