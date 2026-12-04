"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { START_PROJECT_EVENT } from "@/lib/forms";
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
  // The wordmark intro plays once, when the site is first loaded on the homepage. The header stays mounted
  // across client navigation, so returning home later does not replay it.
  const [intro] = useState(() => pathname === "/");

  // Close the menu on navigation.
  useEffect(() => setMenuOpen(false), [pathname]);

  // The Start a project modal opens over everything, so the menu closes first.
  useEffect(() => {
    const close = () => setMenuOpen(false);
    window.addEventListener(START_PROJECT_EVENT, close);
    return () => window.removeEventListener(START_PROJECT_EVENT, close);
  }, []);

  // While the menu is open: freeze the page where it is and close on Escape.
  // Pinning the body (not just overflow: hidden) also holds on iOS Safari; closing puts
  // the reader back at the exact scroll position they left.
  useEffect(() => {
    if (!menuOpen) return;
    const { body } = document;
    const scrollY = window.scrollY;
    body.classList.add("jstn-scroll-locked");
    body.style.setProperty("--jstn-scroll-y", `-${scrollY}px`);
    // Keep keyboard focus inside the menu: the page behind it can't be reached.
    const behind = [document.getElementById("main"), document.querySelector<HTMLElement>(".jstn-site-footer")];
    behind.forEach((element) => element && (element.inert = true));
    // Escape closes the menu and hands focus back to the toggle, since the menu goes inert.
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      document.querySelector<HTMLElement>(`[aria-controls="${MENU_ID}"]`)?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      behind.forEach((element) => element && (element.inert = false));
      body.classList.remove("jstn-scroll-locked");
      body.style.removeProperty("--jstn-scroll-y");
      window.scrollTo({ top: scrollY, behavior: "instant" });
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  return (
    <header
      className={["jstn-site-header", menuOpen && "jstn-site-header--menu-open", intro && "jstn-site-header--intro"]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="jstn-site-header__bar">
        <div className="jstn-site-header__brand-group">
          <Link className="jstn-site-header__brand" href="/" aria-label="JSTN home">
            <Wordmark size="sm" intro={intro} />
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
      <ProgressRuler hidden={menuOpen} />
      <MobileMenu id={MENU_ID} open={menuOpen} items={primaryNav} onNavigate={() => setMenuOpen(false)} />
    </header>
  );
}
