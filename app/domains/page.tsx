import type { Metadata } from "next";
import PageHero from "@/components/atoms/Page-Hero/Page-Hero";
import Statement from "@/components/atoms/Statement/Statement";
import Section from "@/components/molecules/Section/Section";
import DomainForm from "@/components/organisms/Domain-Form/Domain-Form";
import InnerPage from "@/components/templates/Inner-Page/Inner-Page";
import { domains, domainsPage } from "@/lib/content/domains";
import "./domains.scss";

export const metadata: Metadata = {
  title: "Domains",
  description: domainsPage.statement,
};

export default function DomainsPage() {
  return (
    <InnerPage
      title="Domains"
      note={domainsPage.note}
      intro={
        <>
          <PageHero title="Domains for sale" />
          <Statement>{domainsPage.statement}</Statement>
        </>
      }
    >
      <Section index="01" title="Please fill out the form below" note={`${domains.length} available`} id="purchase" gap="lg">
        <div className="jstn-domains">
          <DomainForm domains={domains} />
        </div>
      </Section>
    </InnerPage>
  );
}
