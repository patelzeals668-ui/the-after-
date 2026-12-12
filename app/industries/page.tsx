import type { Metadata } from "next";
import Link from "next/link";
import IndustryAtlas from "@/components/experience/IndustryAtlas";
import SystemMap from "@/components/experience/SystemMap";
import PageHeader from "@/components/layout/PageHeader";
import Photography from "@/components/ui/Photography";
import { industryPhotos } from "@/lib/data/photography";
import { industries } from "@/lib/data/industries";
import { services } from "@/lib/data/services";
import { caseStudies } from "@/lib/data/case-studies";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata(
  "Industries",
  "Explore technology challenges and engineering considerations across healthcare, finance, commerce, education, manufacturing, logistics, and more.",
  "/industries",
);

export default function IndustriesPage() {
  return (
    <main id="main-content" className="studio-paper v7-industries-page">
      <PageHeader photo="manufacturing"
        eyebrow="Industries / Context matters"
        title="Technology shaped around the work."
        description="Industry context influences workflows, data, integration, and risk. Explore common considerations, then define what applies to your organisation."
        action={{ label: "Discuss your context", href: "/contact" }}
      />
      <IndustryAtlas full />
      <section className="studio-shell studio-section">
        <nav aria-label="Industries" className="studio-filters mb-12">
          {industries.map(({ slug, name }) => (
            <a key={slug} href={`#${slug}`} className="border border-[#b7ad99] px-4 py-3 text-sm hover:bg-[#e1d8c6]">{name}</a>
          ))}
        </nav>
        <div className="space-y-20">
          {industries.map((industry, index) => {
            const photo = industryPhotos[industry.slug];
            return (
              <article id={industry.slug} key={industry.slug} className="scroll-mt-24 border-t border-[#b7ad99] pt-10">
                <div className="editorial-split">
                  <div>
                    
                    <p className="mt-6 font-mono text-sm text-brand-blue">0{index + 1} / Industry context</p>
                    <h2 className="mt-4 text-4xl font-medium tracking-tight">{industry.name}</h2>
                    <p className="mt-4">{industry.overview}</p>
                    <Link href={`/contact?industry=${encodeURIComponent(industry.slug)}`} className="studio-link mt-6">
                      Discuss a project →
                    </Link>
                  </div>
                  <div className="grid gap-7 sm:grid-cols-2">
                    {photo&&<figure className="sm:col-span-2"><div className="editorial-visual" data-photo-motion><Photography photo={photo}/></div><figcaption className="photo-caption">Industry context photography; not a client deployment.</figcaption></figure>}
                    <div>
                      <h3 className="text-sm font-bold uppercase tracking-wide">Common challenges</h3>
                      <ul className="mt-3 space-y-2 text-sm">{industry.challenges.map((item) => <li key={item}>— {item}</li>)}</ul>
                    </div>
                    <div>
                      <h3 className="text-sm font-bold uppercase tracking-wide">Data and technical requirements</h3>
                      <ul className="mt-3 space-y-2 text-sm">{industry.requirements.map((item) => <li key={item}>— {item}</li>)}</ul>
                    </div>
                    <div>
                      <h3 className="text-sm font-bold uppercase tracking-wide">Data management</h3>
                      <ul className="mt-3 space-y-2 text-sm">{industry.dataConsiderations.map((item) => <li key={item}>— {item}</li>)}</ul>
                    </div>
                    <div>
                      <h3 className="text-sm font-bold uppercase tracking-wide">Potential solutions</h3>
                      <ul className="mt-3 space-y-2 text-sm">{industry.solutions.map((item) => <li key={item}>— {item}</li>)}</ul>
                    </div>
                    <div>
                      <h3 className="text-sm font-bold uppercase tracking-wide">Security and compliance</h3>
                      <p className="mt-3 text-sm">{industry.securityConsiderations.join(" · ")}</p>
                      <p className="mt-2 text-xs text-ink-muted">{industry.complianceConsiderations}</p>
                    </div>
                    <div className="sm:col-span-2 grid gap-6 border-t border-[#c6bfb0] pt-6 sm:grid-cols-2">
                      <div>
                        <h3 className="text-sm font-bold uppercase tracking-wide">Relevant services</h3>
                        <ul className="mt-3 space-y-2 text-sm">
                          {services.filter((service) => industry.relatedServices.includes(service.id)).map((service) => (
                            <li key={service.id}><Link href={`/services?service=${service.slug}`} className="font-semibold text-brand-blue hover:text-brand-deep">{service.title} →</Link></li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h3 className="text-sm font-bold uppercase tracking-wide">Illustrative concepts</h3>
                        <ul className="mt-3 space-y-2 text-sm">
                          {caseStudies.filter((study) => industry.relatedCaseStudies.includes(study.slug)).map((study) => (
                            <li key={study.slug}><Link href={`/work/${study.slug}`} className="font-semibold text-brand-blue hover:text-brand-deep">{study.title} →</Link></li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
      <SystemMap />
    </main>
  );
}
