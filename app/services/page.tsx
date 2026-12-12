import type { Metadata } from "next";
import PageHeader from "@/components/layout/PageHeader";
import ProductInspector from "@/components/experience/ProductInspector";
import ServiceExplorer from "@/components/sections/services/ServiceExplorer";
import { services } from "@/lib/data/services";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata(
  "Software Engineering Services",
  "Explore software development, web and mobile engineering, AI automation, cloud and DevOps, product design, and technology consulting.",
  "/services",
);

type Props = { searchParams: Promise<{ service?: string }> };

export default async function ServicesPage({ searchParams }: Props) {
  const query = await searchParams;
  const initialService = services.find((service) => service.slug === query.service)?.id;
  return (
    <main id="main-content" className="studio-paper v7-services-page">
      <PageHeader photo="engineers"
        eyebrow="Services / Engineering capabilities"
        title="The engineering catalogue."
        description="Explore practical engineering capabilities, technical considerations, and ways to collaborate. Scope and delivery are defined for each engagement."
        action={{ label: "Discuss a requirement", href: "/contact" }}
      />
      <ServiceExplorer initialService={initialService} />
      <ProductInspector />
    </main>
  );
}
