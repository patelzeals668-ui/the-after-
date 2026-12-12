import type { Metadata } from "next";

import Contact from "@/components/sections/contact/Contact";
import { industries } from "@/lib/data/industries";
import { services } from "@/lib/data/services";
import { createPageMetadata } from "@/lib/seo";

type Props = { searchParams: Promise<{ service?: string; industry?: string }> };

export const metadata: Metadata = createPageMetadata(
  "Contact",
  "Share your project goals and technology needs with THE AFTER. Start a project discovery conversation.",
  "/contact",
);

export default async function ContactPage({ searchParams }: Props) {
  const query = await searchParams;
  const selectedService = services.find((service) => service.slug === query.service)?.slug;
  const selectedIndustry = industries.find((industry) => industry.slug === query.industry)?.slug;

  return (
    <main id="main-content" className="studio-paper v7-contact-page">
      <header className="v7-contact-intro"><span className="v7-section-label">THE NEXT CHAPTER / PROJECT DISCOVERY</span><h1>What shall we<br/><em>make together?</em></h1><p>Describe the problem, shape a brief, and prepare an inquiry. Nothing is sent until you choose to send the email draft.</p></header>
      <Contact initialService={selectedService} initialIndustry={selectedIndustry} />
    </main>
  );
}
