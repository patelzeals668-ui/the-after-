import type { Metadata } from "next";
import PageHeader from "@/components/layout/PageHeader";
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
    <main id="main-content" className="studio-paper">
      <PageHeader photo="collaboration"
        eyebrow="Contact / Project discovery"
        title="Tell us what you’re working on."
        description="A few details help frame the conversation. Sharing this form does not create an engagement or commit you to a particular solution."
      />
      <Contact initialService={selectedService} initialIndustry={selectedIndustry} />
    </main>
  );
}
