import type { Metadata } from "next";
import Photography from "@/components/ui/Photography";
import { studyPhoto } from "@/lib/data/photography";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeader from "@/components/layout/PageHeader";
import ProjectExperiences from "@/components/experience/ProjectExperiences";
import { caseStudies } from "@/lib/data/case-studies";
import { services } from "@/lib/data/services";
import { createPageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies.find((item) => item.slug === slug);
  if (!study) return {};
  return createPageMetadata(`${study.title} — Illustrative Concept`, study.summary, `/work/${study.slug}`);
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const study = caseStudies.find((item) => item.slug === slug);
  if (!study) notFound();

  const relatedServices = services.filter((service) => study.relatedServices.includes(service.id));
  const currentIndex = caseStudies.findIndex((item) => item.slug === study.slug);
  const nextStudy = caseStudies[(currentIndex + 1) % caseStudies.length];

  return (
    <main id="main-content" className={"studio-paper v7-case-page v7-case-"+study.slug}>
      <PageHeader
        eyebrow={`${study.category} / ${study.status}`}
        title={study.title}
        description={study.summary}
        action={{ label: "Discuss a similar challenge", href: "/contact" }}
      />
      <article className="studio-shell studio-section">
        <div className="studio-case-note">
          This is an illustrative concept, not a client engagement or a report of deployed work. No business outcomes or metrics are claimed.
        </div>
        <figure className="editorial-visual-wide mt-8" data-photo-motion>
          <Photography photo={studyPhoto(study.slug)} sizes="(min-width: 1280px) 1280px, 100vw"/>
          <figcaption className="sr-only">Context photograph for {study.title}; not a client project image.</figcaption>
        </figure>
        <p className="photo-caption">Context photography; not a photograph of completed work.</p>
        <ProjectExperiences slug={study.slug}/>
        <section className="editorial-block editorial-split">
          <h2 className="text-2xl">Concept overview</h2>
          <p className="text-lg">{study.overview}</p>
        </section>
        <section className="editorial-block editorial-split">
          <h2 className="text-2xl">Problem framing</h2>
          <ul className="space-y-3">{study.challenge.map((item) => <li key={item}>— {item}</li>)}</ul>
        </section>
        <section className="editorial-block editorial-split">
          <h2 className="text-2xl">Possible engineering approach</h2>
          <ul className="space-y-3">{study.solution.map((item) => <li key={item}>— {item}</li>)}</ul>
        </section>
        <section className="editorial-block editorial-split">
          <h2 className="text-2xl">System outline</h2>
          <ol className="grid gap-3 sm:grid-cols-2">{study.architecture.map((item, index) => <li key={item} className="border-t border-[#b7ad99] py-4"><span className="font-mono text-xs text-brand-blue">0{index + 1}</span><p className="mt-2">{item}</p></li>)}</ol>
        </section>
        <section className="editorial-block editorial-split">
          <h2 className="text-2xl">Illustrative stack</h2>
          <ul className="flex flex-wrap gap-2">{study.technologyStack.map((item) => <li key={item} className="border border-[#b7ad99] px-3 py-2 text-sm">{item}</li>)}</ul>
        </section>
        <section className="editorial-block editorial-split">
          <h2 className="text-2xl">Possible deliverables</h2>
          <ul className="space-y-3">{study.deliverables.map((item) => <li key={item}>— {item}</li>)}</ul>
        </section>
        <section className="editorial-block editorial-split">
          <h2 className="text-2xl">Method, security, and scale</h2>
          <div className="space-y-5">
            <p>This concept suggests discovery, architecture definition, incremental implementation, and validation before deployment.</p>
            <p>Any real implementation would require project-specific reviews of data access, identity, integration failure modes, recovery, and operational monitoring.</p>
            <p className="border-l-2 border-[#8a5940] pl-4 text-sm">No deployed system, security certification, or verified business outcome is represented here.</p>
          </div>
        </section>
        <section className="editorial-block editorial-split">
          <h2 className="text-2xl">Related capabilities</h2>
          <div className="flex flex-wrap gap-3">{relatedServices.map((service) => <Link key={service.id} href={`/services?service=${service.slug}`} className="border border-[#b7ad99] px-3 py-2 text-sm hover:border-brand-blue">{service.title}</Link>)}</div>
        </section>
        <section className="flex flex-wrap items-center justify-between gap-5 pt-10">
          <Link href="/work" className="studio-link">← All illustrative work</Link>
          <Link href={`/work/${nextStudy.slug}`} className="studio-link">Next concept: {nextStudy.title} →</Link>
        </section>
      </article>
    </main>
  );
}
