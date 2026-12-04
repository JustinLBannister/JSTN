import type { Metadata } from "next";
import PageHero from "@/components/atoms/Page-Hero/Page-Hero";
import Statement from "@/components/atoms/Statement/Statement";
import CtaBand from "@/components/molecules/Cta-Band/Cta-Band";
import InnerPage from "@/components/templates/Inner-Page/Inner-Page";
import { purchaseComplete } from "@/lib/content/domains";

export const metadata: Metadata = {
  title: "Domain purchase complete",
  robots: { index: false },
};

export default function DomainPurchaseCompletePage() {
  return (
    <InnerPage
      title="Domains"
      crumb="Purchase complete"
      back={{ href: "/domains", label: "All domains", shortLabel: "Back" }}
      intro={
        <>
          <PageHero title="Purchase complete" />
          <Statement>{purchaseComplete.statement}</Statement>
        </>
      }
    >
      <CtaBand />
    </InnerPage>
  );
}
