import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/layout/PageHeader";
import { companyProfile, processSteps } from "@/lib/data/company";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata(
  "About",
  "Learn about THE AFTER's engineering philosophy, mission, vision, and approach to building useful technology.",
  "/about",
);

export default function AboutPage() {
  return (
    <main id="main-content">
      <PageHeader
        eyebrow="About THE AFTER"
        title="Ideas today shape what comes after."
        description="We bring software development, IT consulting, and technology engineering together around the problem that needs solving."
        action={{ label: "Talk with our team", href: "/contact" }}
      />
      <section className="container grid gap-12 py-20 lg:grid-cols-2 lg:gap-24 lg:py-28">
        <div>
          <p className="eyebrow">Our perspective</p>
          <h2 className="mt-4 text-3xl sm:text-4xl">Technology is a means, not the starting point.</h2>
        </div>
        <div className="space-y-5 text-lg">
          <p>
            THE AFTER is a software development and IT consulting company. We work across product thinking, engineering,
            integration, and operations to help teams make informed technology decisions.
          </p>
          <p>
            Our name reflects a simple belief: the systems and choices we make now influence what becomes possible next.
            Good engineering considers that future without losing sight of today&apos;s real needs.
          </p>
          <p className="font-heading font-semibold text-ink">{companyProfile.tagline}</p>
        </div>
      </section>
      <section className="bg-slate-50 py-20 lg:py-24">
        <div className="container grid gap-6 md:grid-cols-2">
          <article className="border-t-2 border-brand-blue bg-white p-8">
            <p className="eyebrow">Mission</p>
            <h2 className="mt-4 text-2xl">Make technology useful and dependable.</h2>
            <p className="mt-4">{companyProfile.mission}</p>
          </article>
          <article className="border-t-2 border-brand-violet bg-white p-8">
            <p className="eyebrow">Vision</p>
            <h2 className="mt-4 text-2xl">Build with the future in mind.</h2>
            <p className="mt-4">{companyProfile.vision}</p>
          </article>
        </div>
      </section>
      <section className="container py-20 lg:py-28">
        <p className="eyebrow">How we work</p>
        <h2 className="mt-4 max-w-2xl text-3xl sm:text-4xl">Principles that guide the engineering.</h2>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {companyProfile.coreValues.map((value, index) => (
            <article key={value.title} className="border-t border-slate-300 py-6">
              <span className="font-mono text-sm text-brand-blue">0{index + 1}</span>
              <h3 className="mt-4 text-xl">{value.title}</h3>
              <p className="mt-3">{value.text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="bg-navy py-20 text-white lg:py-24">
        <div className="container">
          <p className="eyebrow text-brand-cyan">Methodology</p>
          <h2 className="mt-4 max-w-2xl text-3xl text-white sm:text-4xl">A clear path from idea to delivery.</h2>
          <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, index) => (
              <li key={step.title} className="border-t border-white/20 pt-5">
                <span className="font-mono text-sm text-brand-cyan">0{index + 1}</span>
                <h3 className="mt-4 text-lg text-white">{step.title}</h3>
                <p className="mt-2 text-sm text-slate-300">{step.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10 max-w-3xl border-t border-white/15 pt-6">
            <h3 className="text-lg text-white">Quality and security principles</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              {companyProfile.qualityStandards.map((standard) => <li key={standard}>— {standard}</li>)}
            </ul>
            <p className="mt-5 text-xs text-slate-400">Practices are defined for each project; this site does not claim independent certifications or formal compliance status.</p>
          </div>
          <Link href="/services" className="mt-8 inline-flex font-semibold text-brand-cyan hover:text-white">Explore our services →</Link>
        </div>
      </section>
    </main>
  );
}
