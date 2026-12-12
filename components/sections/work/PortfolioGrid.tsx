"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { caseStudies } from "@/lib/data/case-studies";

export default function PortfolioGrid() {
  const [category, setCategory] = useState("All");
  const reducedMotion = useReducedMotion();
  const categories = useMemo(() => ["All", ...new Set(caseStudies.map((item) => item.category))], []);
  const visible = category === "All" ? caseStudies : caseStudies.filter((item) => item.category === category);

  return (
    <>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter illustrative work">
        {categories.map((item) => (
          <button
            type="button"
            key={item}
            aria-pressed={category === item}
            onClick={() => setCategory(item)}
            className={`min-h-11 border px-4 text-sm font-semibold transition-colors ${
              category === item ? "border-navy bg-navy text-white" : "border-slate-300 bg-white text-ink hover:border-brand-blue"
            }`}
          >
            {item}
          </button>
        ))}
      </div>
      <motion.div layout className="mt-8 grid gap-6 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {visible.map((study) => (
            <motion.article
              key={study.slug}
              layout
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="group border border-slate-200 bg-white transition-shadow hover:shadow-card-hover"
            >
              <Link href={`/work/${study.slug}`} className="block focus-visible:outline-none">
                <div className="relative overflow-hidden">
                  <Image
                    src={study.image}
                    alt=""
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="aspect-[16/9] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                  <span className="absolute left-4 top-4 bg-white px-3 py-1 text-xs font-semibold">{study.status}</span>
                </div>
                <div className="p-6 sm:p-8">
                  <p className="eyebrow">{study.category}</p>
                  <h2 className="mt-3 text-2xl">{study.title}</h2>
                  <p className="mt-3">{study.summary}</p>
                  <span className="mt-6 inline-flex font-semibold text-brand-blue">Explore concept <span className="ml-2" aria-hidden>→</span></span>
                </div>
              </Link>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
      {visible.length === 0 && <p className="mt-8 border border-dashed border-slate-300 p-8 text-center">No examples in this category yet.</p>}
      <p className="mt-8 text-xs text-ink-muted">These concepts are intended to explain possible approaches. They do not describe completed client work.</p>
    </>
  );
}
