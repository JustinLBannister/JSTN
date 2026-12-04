import type { Metadata } from "next";
import Button from "@/components/atoms/Button/Button";
import PageHero from "@/components/atoms/Page-Hero/Page-Hero";
import RequestedPath from "@/components/atoms/Requested-Path/Requested-Path";
import InnerPage, { IntroAction } from "@/components/templates/Inner-Page/Inner-Page";
import "./not-found.scss";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <InnerPage
      title="Error 404"
      note="Page not found"
      end={<RequestedPath />}
      endFromSm
      gap="tight"
      introGap="snug"
      intro={
        <>
          <PageHero title="404" size="error" />
          <p className="jstn-not-found__headline">This page isn’t on the drawing.</p>
          <p className="jstn-not-found__body">
            The link may be old, or the page may have moved. Everything else is where you left it.
          </p>
          <IntroAction>
            <Button href="/">Back to home</Button>
            <Button href="/projects" variant="outline">
              See the projects
            </Button>
          </IntroAction>
        </>
      }
    />
  );
}
