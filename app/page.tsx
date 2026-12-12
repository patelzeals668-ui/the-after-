import type { Metadata } from "next";
import SequenceFilm from "@/components/experience/SequenceFilm";
import SpatialWall from "@/components/experience/SpatialWall";
import ProductInspector from "@/components/experience/ProductInspector";
import SystemMap from "@/components/experience/SystemMap";
import About from "@/components/sections/home/About";
import Services from "@/components/sections/home/Services";
import Industries from "@/components/sections/home/Industries";
import Process from "@/components/sections/home/Process";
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
      <SpatialWall />
      <ProductInspector />
      <SystemMap />
      <Services />
      <About />
      <Process />
      <Industries />
      <CtaBanner />
    </main>
  );
}
