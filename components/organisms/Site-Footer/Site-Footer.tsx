import Link from "next/link";
import FooterWordmark from "@/components/atoms/Footer-Wordmark/Footer-Wordmark";
import { settings } from "@/lib/site";
import "./site-footer.scss";

// Footer-Wordmark sits above every footer, so the organism renders both.
export default function SiteFooter() {
  return (
    <>
      <FooterWordmark />
      <footer className="jstn-site-footer">
        <p className="jstn-site-footer__credit">
          <span className="jstn-site-footer__name">{settings.name}</span>
          <span className="jstn-site-footer__role">
            <span className="jstn-site-footer__dash" aria-hidden="true">
              —{" "}
            </span>
            {settings.role}
          </span>
        </p>
        <nav className="jstn-site-footer__links" aria-label="Footer">
          <Link className="jstn-site-footer__link" href="/sitemap">
            Sitemap
          </Link>
          <a className="jstn-site-footer__link" href={settings.linkedinUrl}>
            LinkedIn
          </a>
        </nav>
      </footer>
    </>
  );
}
