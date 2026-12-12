import type { Metadata } from "next";
import SequenceFilm from "@/components/experience/SequenceFilm";
import CapabilityGallery from "@/components/experience/CapabilityGallery";
import StudioJourney from "@/components/experience/StudioJourney";
import IndustryAtlas from "@/components/experience/IndustryAtlas";
import Portfolio from "@/components/sections/home/Portfolio";
import CtaBanner from "@/components/sections/home/CtaBanner";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata(
  "Software Engineering & IT Consulting",
  "THE AFTER helps teams turn complex ideas into useful software through product engineering, cloud platforms, AI automation, and technology consulting.",
  "/",
);

export default function Home() {
  return (
    <main id="main-content">
      <SequenceFilm />
      <CapabilityGallery />
      <Portfolio />
      <StudioJourney />
      <IndustryAtlas />
      <CtaBanner />
    </main>
  );
}
