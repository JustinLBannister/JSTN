import Link from "next/link";
import Arrow from "@/components/atoms/Icon/Arrow";
import type { NavChild } from "@/lib/site";
import "./nav-dropdown.scss";

type NavDropdownProps = {
  id: string;
  open: boolean;
  items: NavChild[];
  all: NavChild;
  onNavigate?: () => void;
};

export default function NavDropdown({ id, open, items, all, onNavigate }: NavDropdownProps) {
  return (
    <div id={id} className={["jstn-nav-dropdown", open && "jstn-nav-dropdown--open"].filter(Boolean).join(" ")}>
      {items.map((item) => (
        <Link key={item.href} className="jstn-nav-dropdown__row" href={item.href} onClick={onNavigate} tabIndex={open ? 0 : -1}>
          <span>{item.label}</span>
          <span className="jstn-nav-dropdown__stop" aria-hidden="true" />
          <Arrow className="jstn-nav-dropdown__arrow" />
        </Link>
      ))}
      <Link
        className="jstn-nav-dropdown__row jstn-nav-dropdown__all"
        href={all.href}
        onClick={onNavigate}
        tabIndex={open ? 0 : -1}
      >
        {all.label}
      </Link>
    </div>
  );
}
