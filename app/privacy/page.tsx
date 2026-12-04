import type { Metadata } from "next";
import LegalPage from "@/components/templates/Legal-Page/Legal-Page";
import { privacy } from "@/lib/content/legal";

export const metadata: Metadata = { title: privacy.title };

export default function PrivacyPage() {
  return <LegalPage page={privacy} />;
}
