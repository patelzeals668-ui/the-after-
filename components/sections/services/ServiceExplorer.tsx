"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { services } from "@/lib/data/services";
import { architectureLayers, type ArchitectureLayer } from "@/lib/data/architecture";
import { caseStudies } from "@/lib/data/case-studies";
import { DynamicArchitectureCanvas } from "@/components/3d/DynamicCanvas";

export default function ServiceExplorer({ initialService }: { initialService?: string }) {
  const [selectedId, setSelectedId] = useState(initialService ?? services[0].id);
  const [layer, setLayer] = useState<ArchitectureLayer>(architectureLayers[0]);
  const reducedMotion = useReducedMotion();
  const service = services.find((item) => item.id === selectedId) ?? services[0];
  const Icon = service.icon;

  useEffect(() => {
    if (initialService) setSelectedId(initialService);
  }, [initialService]);

  return (
    <>
      <section className="container py-16 lg:py-20" aria-labelledby="service-selector-heading">
        <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-14">
          <div>
            <p className="eyebrow">Choose an area</p>
            <h2 id="service-selector-heading" className="mt-4 text-3xl">Services shaped around your context.</h2>
            <div className="mt-8 grid gap-2" role="tablist" aria-label="Technology services">
              {services.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  id={`tab-${item.id}`}
                  role="tab"
                  aria-selected={selectedId === item.id}
                  aria-controls="service-detail"
                  tabIndex={selectedId === item.id ? 0 : -1}
                  onClick={() => setSelectedId(item.id)}
                  onKeyDown={(event) => {
                    if (!["ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
                    event.preventDefault();
                    const tabs = Array.from(event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>('[role="tab"]') ?? []);
                    const index = tabs.indexOf(event.currentTarget);
                    const nextIndex = event.key === "Home"
                      ? 0
                      : event.key === "End"
                        ? tabs.length - 1
                        : (index + (event.key === "ArrowDown" || event.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
                    tabs[nextIndex]?.focus();
                    tabs[nextIndex]?.click();
                  }}
                  className={`flex min-h-12 items-center justify-between border-l-2 px-4 text-left text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue ${
                    selectedId === item.id
                      ? "border-brand-blue bg-brand-blue/5 text-brand-deep"
                      : "border-slate-200 text-ink-muted hover:bg-slate-50"
                  }`}
                >
                  {item.title}
                  <span aria-hidden>→</span>
                </button>
              ))}
            </div>
          </div>
          <div id="service-detail" role="tabpanel" aria-labelledby={`tab-${service.id}`} className="min-h-[30rem]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.article
                key={service.id}
                initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="border border-slate-200 bg-white p-6 shadow-card sm:p-8"
              >
                <span className="flex h-12 w-12 items-center justify-center bg-brand-blue/10 text-brand-blue"><Icon className="h-6 w-6" /></span>
                <h3 className="mt-5 text-2xl">{service.title}</h3>
                <p className="mt-3 text-lg">{service.detailedDescription}</p>
                <div className="mt-8 grid gap-8 sm:grid-cols-2">
                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-wide">Capabilities</h4>
                    <ul className="mt-3 space-y-2 text-sm">
                      {service.capabilities.map((entry) => <li key={entry}>— {entry}</li>)}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-wide">Needs this can address</h4>
                    <ul className="mt-3 space-y-2 text-sm">
                      {service.benefits.map((entry) => <li key={entry}>— {entry}</li>)}
                    </ul>
                  </div>
                </div>
                <div className="mt-8 border-t border-slate-200 pt-6">
                  <h4 className="text-sm font-bold uppercase tracking-wide">Architecture considerations</h4>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {service.architecture.map((entry) => <span key={entry} className="border border-slate-200 px-3 py-1.5 text-xs">{entry}</span>)}
                  </div>
                </div>
                <div className="mt-8 border-t border-slate-200 pt-6">
                  <h4 className="text-sm font-bold uppercase tracking-wide">Technology stack options</h4>
                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    {Object.entries(service.technologyStack).map(([category, items]) => (
                      <div key={category} className="border-l-2 border-slate-200 pl-4">
                        <h5 className="text-sm font-semibold">{category}</h5>
                        <p className="mt-1 text-sm text-ink-muted">{items.join(" · ")}</p>
                      </div>
                    ))}
                  </div>
                  <p className="mt-4 text-xs text-ink-muted">Examples only; final technology choices depend on requirements and existing systems.</p>
                </div>
                <div className="mt-8 grid gap-8 border-t border-slate-200 pt-6 sm:grid-cols-2">
                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-wide">Example deliverables</h4>
                    <ul className="mt-3 space-y-2 text-sm">
                      {service.deliverables.map((entry) => <li key={entry}>✓ {entry}</li>)}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-wide">Engagement options</h4>
                    <ul className="mt-3 space-y-2 text-sm">{service.engagementModels.map((entry) => <li key={entry}>— {entry}</li>)}</ul>
                  </div>
                </div>
                <div className="mt-8 grid gap-8 border-t border-slate-200 pt-6 sm:grid-cols-2">
                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-wide">Related industries</h4>
                    <p className="mt-3 text-sm">{service.relatedIndustries.join(" · ")}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-wide">Illustrative concepts</h4>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {caseStudies.filter((study) => service.relatedCaseStudies.includes(study.slug)).map((study) => (
                        <Link key={study.slug} href={`/work/${study.slug}`} className="text-sm font-semibold text-brand-blue hover:text-brand-deep">{study.title}</Link>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6">
                  <p className="text-sm text-ink-muted">{service.engagementDuration}</p>
                  <Link href={`/contact?service=${encodeURIComponent(service.slug)}`} className="btn-primary">
                    Ask about this service
                  </Link>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      </section>
      <section className="bg-navy py-16 text-white lg:py-20" aria-labelledby="architecture-heading">
        <div className="container">
          <p className="eyebrow text-brand-cyan">Systems thinking</p>
          <h2 id="architecture-heading" className="mt-4 max-w-2xl text-3xl text-white">Architecture is a set of connected decisions.</h2>
          <p className="mt-4 max-w-2xl text-slate-300">Select a layer to explore the responsibility it represents. This is a conceptual view, not a deployment diagram.</p>
          <div className="mt-10 grid gap-5 lg:grid-cols-[1.3fr_0.7fr]">
            <DynamicArchitectureCanvas selected={layer.id} />
            <div>
              <p className="eyebrow text-brand-cyan">System layers</p>
              <div className="mt-4 grid gap-2">
                {architectureLayers.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setLayer(item)}
                    aria-pressed={layer.id === item.id}
                    className={`flex min-h-12 items-center justify-between border-l-2 px-4 text-left text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan ${
                      layer.id === item.id ? "border-brand-cyan bg-white/10 text-white" : "border-white/10 text-slate-300 hover:bg-white/5"
                    }`}
                  >
                    {item.label}
                    <span className="text-brand-cyan" aria-hidden>↗</span>
                  </button>
                ))}
              </div>
              <div className="mt-4 min-h-24 border-t border-white/10 pt-4" aria-live="polite">
                <h3 className="text-base text-white">{layer.label}</h3>
                <p className="mt-2 text-sm text-slate-300">{layer.responsibility}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="container grid gap-12 py-16 lg:grid-cols-2 lg:py-20">
        <div>
          <p className="eyebrow">Engagement options</p>
          <h2 className="mt-4 text-3xl">Start with the shape of the problem.</h2>
        </div>
        <div className="space-y-5">
          {[
            ["Dedicated engineering collaboration", "Ongoing product and platform work, with priorities and team shape agreed together."],
            ["Fixed-scope MVP or prototype", "A bounded first release or prototype with assumptions and acceptance criteria made explicit."],
            ["Architecture and technical assessment", "A focused review of a system, key risks, and possible next steps."],
          ].map(([title, detail]) => (
            <article key={title} className="border-b border-slate-200 pb-5">
              <h3 className="text-lg">{title}</h3><p className="mt-2 text-sm">{detail}</p>
            </article>
          ))}
          <p className="text-xs text-ink-muted">These are discussion formats, not fixed contractual terms or pricing offers.</p>
        </div>
      </section>
    </>
  );
}
