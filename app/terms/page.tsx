import type { Metadata } from "next";
import LegalPage from "@/components/templates/Legal-Page/Legal-Page";
import { terms } from "@/lib/content/legal";

export const metadata: Metadata = { title: terms.title };

export default function TermsPage() {
  return <LegalPage page={terms} />;
}
