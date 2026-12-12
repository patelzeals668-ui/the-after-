import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/layout/PageHeader";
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
    <main id="main-content">
      <PageHeader
        eyebrow="Industries / Context matters"
        title="Technology shaped around the work."
        description="Industry context influences workflows, data, integration, and risk. Explore common considerations, then define what applies to your organisation."
        action={{ label: "Discuss your context", href: "/contact" }}
      />
      <section className="container py-14 lg:py-20">
        <nav aria-label="Industries" className="mb-12 flex flex-wrap gap-2">
          {industries.map(({ slug, name }) => (
            <a key={slug} href={`#${slug}`} className="border border-slate-300 px-3 py-2 text-sm hover:border-brand-blue hover:text-brand-blue">{name}</a>
          ))}
        </nav>
        <div className="space-y-16">
          {industries.map((industry, index) => {
            const Icon = industry.icon;
            return (
              <article id={industry.slug} key={industry.slug} className="scroll-mt-24 border-t border-slate-300 pt-8">
                <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
                  <div>
                    <span className="flex h-12 w-12 items-center justify-center bg-brand-blue/10 text-brand-blue"><Icon className="h-6 w-6" /></span>
                    <p className="mt-6 font-mono text-sm text-brand-blue">0{index + 1} / Industry context</p>
                    <h2 className="mt-2 text-3xl">{industry.name}</h2>
                    <p className="mt-4">{industry.overview}</p>
                    <Link href={`/contact?industry=${encodeURIComponent(industry.slug)}`} className="mt-6 inline-flex font-semibold text-brand-blue hover:text-brand-deep">
                      Discuss a project →
                    </Link>
                  </div>
                  <div className="grid gap-7 sm:grid-cols-2">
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
                    <div className="sm:col-span-2 grid gap-6 border-t border-slate-200 pt-6 sm:grid-cols-2">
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
    </main>
  );
}
