import type { Metadata } from "next";
import { Nav } from "@/components/site/Nav";
import { Contact, Footer } from "@/components/site/Contact";
import {
  StatementBlock,
  ApproachGrid,
  Timeline,
  BeyondScreen,
  ResumeDownload,
  ClosingCTA,
} from "@/components/about/AboutSections";

export const metadata: Metadata = {
  title: "About · Gaddangi Sai Prakash",
};

// Components per Fable/01-system/09-about-page.md. Three reference sections
// are deliberately absent: speaking, testimonials, and a photograph.
export default function AboutPage() {
  return (
    <>
      <Nav />
      <main
        id="content"
        className="mx-auto w-full max-w-[1120px] flex-1 px-s4 md:px-[64px]"
      >
        <StatementBlock />
        <div className="mt-s16 grid gap-s16">
          <ApproachGrid />
          <Timeline />
          <BeyondScreen />
          <ResumeDownload />
        </div>
        <div className="mt-s16">
          <ClosingCTA />
          <Contact />
          <Footer />
        </div>
      </main>
    </>
  );
}
