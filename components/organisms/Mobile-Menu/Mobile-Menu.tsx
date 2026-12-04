"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Button from "@/components/atoms/Button/Button";
import Plus from "@/components/atoms/Icon/Plus";
import StatusChips from "@/components/molecules/Status-Chips/Status-Chips";
import { isCurrent } from "@/components/organisms/Main-Nav/Main-Nav";
import { type NavItem, settings } from "@/lib/site";
import "./mobile-menu.scss";

type MobileMenuProps = { id: string; open: boolean; items: NavItem[]; onNavigate: () => void };

export default function MobileMenu({ id, open, items, onNavigate }: MobileMenuProps) {
  const pathname = usePathname();
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <div
      id={id}
      className={["jstn-mobile-menu", open && "jstn-mobile-menu--open"].filter(Boolean).join(" ")}
      inert={!open}
    >
      <div className="jstn-mobile-menu__top">
        <p className="jstn-mobile-menu__label">Menu · {items.length} pages</p>
        <nav className="jstn-mobile-menu__list" aria-label="Main, mobile">
          {items.map((item) => {
            const current = isCurrent(pathname, item.href);
            const word = (
              <span className="jstn-mobile-menu__word">
                {item.label}
                <span className="jstn-mobile-menu__stop" aria-hidden="true" />
              </span>
            );

            if (!item.children) {
              return (
                <div key={item.href} className="jstn-mobile-menu__item">
                  <Link
                    className="jstn-mobile-menu__row"
                    href={item.href}
                    aria-current={current ? "page" : undefined}
                    onClick={onNavigate}
                  >
                    {word}
                    <span className="jstn-mobile-menu__meta">[{item.index}]</span>
                  </Link>
                </div>
              );
            }

            const isExpanded = expanded === item.href;
            const subId = `${id}-sub-${item.index}`;
            return (
              <div key={item.href} className="jstn-mobile-menu__item">
                <button
                  type="button"
                  className={["jstn-mobile-menu__row", isExpanded && "jstn-mobile-menu__row--expanded"]
                    .filter(Boolean)
                    .join(" ")}
                  aria-expanded={isExpanded}
                  aria-controls={subId}
                  onClick={() => setExpanded(isExpanded ? null : item.href)}
                >
                  {word}
                  <span className="jstn-mobile-menu__meta">
                    <Plus verticalClassName="jstn-mobile-menu__plus-v" />[{item.index}]
                  </span>
                </button>
                <div id={subId} className="jstn-mobile-menu__sub">
                  <div className="jstn-mobile-menu__sub-clip">
                    <div className="jstn-mobile-menu__sub-list" inert={!isExpanded}>
                      {item.children.map((child) => (
                        <Link key={child.href} className="jstn-mobile-menu__sub-link" href={child.href} onClick={onNavigate}>
                          {child.label}
                        </Link>
                      ))}
                      <Link className="jstn-mobile-menu__sub-link" href={item.href} onClick={onNavigate}>
                        {item.allLabel ?? `All ${item.label.toLowerCase()}`}
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </nav>
      </div>

      <div className="jstn-mobile-menu__bottom">
        <StatusChips
          layout="grid"
          chips={[
            { tag: "Availability", value: settings.availability },
            { tag: "Local time", city: settings.city, timeZone: settings.timeZone },
          ]}
        />
        {/* TODO(step 9): open the Start a project modal instead of going to Contact. */}
        <Button href="/contact" block>
          Start a project
        </Button>
        <div className="jstn-mobile-menu__contact">
          <a className="jstn-mobile-menu__contact-link" href={`tel:${settings.phone}`}>
            {settings.phone}
          </a>
          <a className="jstn-mobile-menu__contact-link" href={settings.linkedinUrl}>
            LinkedIn
          </a>
        </div>
      </div>
    </div>
  );
}
