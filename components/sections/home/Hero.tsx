"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { DynamicHeroCanvas } from "@/components/3d/DynamicCanvas";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const reducedMotion = useReducedMotion();
  return (
    <section id="home" className="relative overflow-hidden bg-navy-950 pb-20 pt-32 text-white sm:pt-36 lg:pb-28 lg:pt-44">
      <div className="grid-pattern absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" aria-hidden />
      <div className="absolute -left-40 top-10 h-[28rem] w-[28rem] rounded-full bg-brand-cyan/20 blur-[120px]" aria-hidden />
      <div className="absolute -right-32 top-40 h-[26rem] w-[26rem] rounded-full bg-brand-violet/25 blur-[120px]" aria-hidden />

      <div className="container relative grid items-center gap-14 lg:grid-cols-2 lg:gap-10">
        <div>
          <motion.span
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.6, ease }}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-slate-300 backdrop-blur"
          >
            <span className="h-2 w-2 rounded-full bg-brand-gradient" />
            Ideas Today • A Better Tomorrow
          </motion.span>

          <motion.h1
            initial={reducedMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.7, delay: reducedMotion ? 0 : 0.1, ease }}
            className="mt-6 text-4xl font-extrabold leading-[1.1] text-white sm:text-5xl lg:text-[3.6rem]"
          >
            Ideas today. <span className="text-gradient">Engineered</span> for what comes next.
          </motion.h1>

          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.7, delay: reducedMotion ? 0 : 0.2, ease }}
            className="mt-6 max-w-xl text-lg text-slate-300"
          >
            We help teams turn complex ideas into useful software through thoughtful product engineering, cloud platforms,
            automation, and technology consulting.
          </motion.p>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.7, delay: reducedMotion ? 0 : 0.3, ease }}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <Link href="/contact" className="btn-gradient px-7 py-3.5 text-base">
              Start a Project <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/work" className="btn-outline-light px-7 py-3.5 text-base">Explore Our Work</Link>
          </motion.div>

          <motion.ul
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: reducedMotion ? 0 : 0.7, delay: reducedMotion ? 0 : 0.45 }}
            className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-400"
          >
            {["Practical engineering", "Collaborative delivery", "Built around your needs"].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-brand-cyan" /> {t}
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, scale: 0.96, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.9, delay: reducedMotion ? 0 : 0.2, ease }}
          className="relative mx-auto w-full max-w-xl"
        >
          <DynamicHeroCanvas />
        </motion.div>
      </div>

      <div className="container relative mt-14 lg:mt-16">
        <p className="mx-auto max-w-3xl text-center text-sm text-slate-400">
          From early product thinking to production-ready systems, we partner with teams to make technology useful,
          maintainable, and ready for what comes next.
        </p>
      </div>
    </section>
  );
}
