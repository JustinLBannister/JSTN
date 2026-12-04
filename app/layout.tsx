import type { Metadata, Viewport } from "next";
import { barlowCondensed, interTight, jetbrainsMono } from "./fonts";
import SkipLink from "@/components/atoms/Skip-Link/Skip-Link";
import SiteFooter from "@/components/organisms/Site-Footer/Site-Footer";
import StartProject from "@/components/organisms/Start-Project/Start-Project";
import SiteHeader from "@/components/organisms/Site-Header/Site-Header";
import { settings } from "@/lib/site";
import "../styles/main.scss";

export const metadata: Metadata = {
  metadataBase: new URL(settings.url),
  title: {
    default: "Justin L. Bannister · Digital Consultant",
    template: "%s · Justin L. Bannister",
  },
  description:
    "I help business owners and agencies plan, build and look after websites that solve real problems.",
  icons: { icon: "/brand/JSTN-Monogram-On-Dark.svg", apple: "/apple-icon.png" },
  // The preview image is app/opengraph-image.png; the iOS icon is app/apple-icon.png.
  openGraph: { type: "website", siteName: settings.name, locale: "en_US" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#0A0A0A",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const fontVars = [interTight.variable, barlowCondensed.variable, jetbrainsMono.variable].join(" ");
  return (
    <html lang="en" className={fontVars}>
      <body>
        <SkipLink />
        <SiteHeader />
        <main id="main" className="jstn-main" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter />
        <StartProject />
      </body>
    </html>
  );
}
