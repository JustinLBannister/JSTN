"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import Chevron from "@/components/atoms/Icon/Chevron";
import NavDropdown from "@/components/molecules/Nav-Dropdown/Nav-Dropdown";
import type { NavItem } from "@/lib/site";
import "./main-nav.scss";

export function isCurrent(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function MainNav({ items }: { items: NavItem[] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState<string | null>(null);
  // Set while Escape moves focus back to the link, so that focus does not reopen the panel.
  const closingByKey = useRef(false);

  return (
    <nav className="jstn-main-nav" aria-label="Main">
      {items.map((item) => {
        const current = isCurrent(pathname, item.href);
        const isOpen = open === item.href;
        const dropdownId = `jstn-nav-dropdown-${item.index}`;
        const classes = [
          "jstn-main-nav__item",
          current && "jstn-main-nav__item--current",
          isOpen && "jstn-main-nav__item--open",
        ]
          .filter(Boolean)
          .join(" ");

        if (!item.children) {
          return (
            <div key={item.href} className={classes}>
              <Link className="jstn-main-nav__link" href={item.href} aria-current={current ? "page" : undefined}>
                <span className="jstn-main-nav__index">[{item.index}]</span> {item.label}
              </Link>
            </div>
          );
        }

        return (
          <div
            key={item.href}
            className={classes}
            onMouseEnter={() => setOpen(item.href)}
            onMouseLeave={() => setOpen(null)}
            onFocus={() => {
              if (closingByKey.current) closingByKey.current = false;
              else setOpen(item.href);
            }}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpen(null);
            }}
            onKeyDown={(event) => {
              if (event.key === "Escape" && isOpen) {
                setOpen(null);
                const link = event.currentTarget.querySelector<HTMLElement>(".jstn-main-nav__link");
                if (link && document.activeElement !== link) {
                  closingByKey.current = true;
                  link.focus();
                }
              }
            }}
          >
            <Link
              className="jstn-main-nav__link"
              href={item.href}
              aria-current={current ? "page" : undefined}
              aria-expanded={isOpen}
              aria-controls={dropdownId}
            >
              <span className="jstn-main-nav__index">[{item.index}]</span> {item.label}
              <Chevron className="jstn-main-nav__chevron" />
            </Link>
            <NavDropdown
              id={dropdownId}
              open={isOpen}
              items={item.children}
              all={{ label: item.allLabel ?? `All ${item.label.toLowerCase()}`, href: item.href }}
              onNavigate={() => setOpen(null)}
            />
          </div>
        );
      })}
    </nav>
  );
}
