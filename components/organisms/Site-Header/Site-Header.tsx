"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Button from "@/components/atoms/Button/Button";
import MenuToggle from "@/components/atoms/Menu-Toggle/Menu-Toggle";
import ProgressRuler from "@/components/atoms/Progress-Ruler/Progress-Ruler";
import Wordmark from "@/components/molecules/Wordmark/Wordmark";
import MainNav from "@/components/organisms/Main-Nav/Main-Nav";
import MobileMenu from "@/components/organisms/Mobile-Menu/Mobile-Menu";
import { primaryNav, settings } from "@/lib/site";
import "./site-header.scss";

const MENU_ID = "jstn-mobile-menu";

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  // Close the menu on navigation.
  useEffect(() => setMenuOpen(false), [pathname]);

  // While the menu is open: lock page scroll and close on Escape.
  useEffect(() => {
    if (!menuOpen) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  return (
    <header className="jstn-site-header">
      <div className="jstn-site-header__bar">
        <div className="jstn-site-header__brand-group">
          <Link className="jstn-site-header__brand" href="/" aria-label="JSTN home">
            <Wordmark size="sm" />
          </Link>
          <p className="jstn-site-header__tagline">
            {settings.name} / {settings.role}
          </p>
        </div>
        <MainNav items={primaryNav} />
        <Button href="/contact" size="sm" className="jstn-site-header__cta">
          Let&rsquo;s talk
        </Button>
        <MenuToggle open={menuOpen} controls={MENU_ID} onToggle={() => setMenuOpen((open) => !open)} />
      </div>
      <ProgressRuler />
      <MobileMenu id={MENU_ID} open={menuOpen} items={primaryNav} onNavigate={() => setMenuOpen(false)} />
    </header>
  );
}
