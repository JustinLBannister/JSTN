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
type AsLink = Common & { href: string; type?: never; onClick?: never };
type AsButton = Common & { href?: never; type?: "button" | "submit"; onClick?: () => void };

export default function Button(props: AsLink | AsButton) {
  const { children, variant = "primary", block, size, className } = props;
  const arrow = props.arrow ?? variant === "primary";
  const classes = [
    "button",
    `button--${variant}`,
    block && "button--block",
    size && `button--${size}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const inner = (
    <>
      <span className="button__label">{children}</span>
      {arrow && <Arrow className="button__arrow" />}
    </>
  );

  if (props.href !== undefined) {
    return (
      <Link className={classes} href={props.href}>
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
