import Link from "next/link";
import Arrow from "@/components/atoms/Icon/Arrow";
import "./button.scss";

type Common = {
  children: React.ReactNode;
  variant?: "primary" | "outline";
  block?: boolean;
  size?: "sm";
  arrow?: boolean;
  className?: string;
};
type AsLink = Common & {
  href: string;
  type?: never;
  onClick?: never;
  /** For a link that also runs script (Start a project opens a modal, falling back to the href). */
  onClickLink?: (event: React.MouseEvent<HTMLAnchorElement>) => void;
};
type AsButton = Common & { href?: never; type?: "button" | "submit"; onClick?: () => void; onClickLink?: never };

export default function Button(props: AsLink | AsButton) {
  const { children, variant = "primary", block, size, className } = props;
  const arrow = props.arrow ?? variant === "primary";
  const classes = [
    "jstn-button",
    `jstn-button--${variant}`,
    block && "jstn-button--block",
    size && `jstn-button--${size}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const inner = (
    <>
      <span className="jstn-button__label">{children}</span>
      {arrow && <Arrow className="jstn-button__arrow" />}
    </>
  );

  if (props.href !== undefined) {
    return (
      <Link className={classes} href={props.href} onClick={props.onClickLink}>
        {inner}
      </Link>
    );
  }
  return (
    <button className={classes} type={props.type ?? "button"} onClick={props.onClick}>
      {inner}
    </button>
  );
}
