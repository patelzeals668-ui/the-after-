import type { Metadata } from "next";
import Hero from "@/components/sections/home/Hero";
import Exhibition from "@/components/sections/home/Exhibition";
import About from "@/components/sections/home/About";
import Services from "@/components/sections/home/Services";
import Industries from "@/components/sections/home/Industries";
import Process from "@/components/sections/home/Process";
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
      <Hero />
      <Exhibition />
      <Portfolio />
      <Services />
      <About />
      <Process />
      <Industries />
      <CtaBanner />
    </main>
  );
}
