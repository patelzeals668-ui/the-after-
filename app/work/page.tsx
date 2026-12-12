import type { Metadata } from "next";
import PageHeader from "@/components/layout/PageHeader";
import SpatialWall from "@/components/experience/SpatialWall";
import PortfolioGrid from "@/components/sections/work/PortfolioGrid";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata(
  "Illustrative Work",
  "Explore illustrative engineering concepts for commerce, business operations, AI-assisted workflows, and connected systems.",
  "/work",
);

export default function WorkPage() {
  return (
    <main id="main-content" className="studio-paper v7-work-page">
      <PageHeader photo="workplace"
        eyebrow="Our work / Concept studies"
        title="An exhibition of possibilities."
        description="The examples on this page are illustrative concepts—not client engagements, shipped products, or verified outcomes."
      />
      <SpatialWall />
      <section className="studio-shell studio-section">
        <PortfolioGrid />
      </section>
    </main>
  );
}
