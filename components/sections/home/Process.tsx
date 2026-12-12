"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { processSteps } from "@/lib/data/company";

gsap.registerPlugin(useGSAP);

const deliverables = [
  "Shared goals and acceptance criteria",
  "System boundaries and delivery plan",
  "Working increments and review evidence",
  "Release preparation and handover",
];

export default function Process() {
  const section = useRef<HTMLElement>(null);
  const [chapter, setChapter] = useState(0);
  const reduced = useReducedMotion();
  const Icon = processSteps[chapter].icon;

  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const chapters = Array.from(section.current?.querySelectorAll<HTMLElement>("[data-chapter]") ?? []);
      // Native page scrolling; no scroll interception or artificial pinning.
      chapters.forEach((element, index) => {
        ScrollTrigger.create({
          trigger: element,
          start: "top 58%",
          end: "bottom 58%",
          onEnter: () => setChapter(index),
          onEnterBack: () => setChapter(index),
        });
      });
      return () => setChapter(0);
    });
    return () => media.revert();
  }, { scope: section });

  return (
    <section ref={section} id="process" className="bg-[#e6eaeb] py-20 text-[#14232d] lg:py-28">
      <div className="container">
        <div className="border-b border-slate-300 pb-12">
          <span className="text-xs font-semibold uppercase tracking-[.18em] text-slate-600">03 / The process</span>
          <h2 className="mt-5 max-w-3xl text-4xl font-semibold leading-[1.05] tracking-[-.05em] sm:text-6xl">From a conversation to a working system.</h2>
          <p className="mt-5 max-w-xl text-slate-600">Know what happens next, what gets delivered and where your team takes part.</p>
        </div>
        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
          <div className="hidden lg:block" aria-hidden="true">
            <div className="sticky top-28 overflow-hidden border border-[#3c5564] bg-[#10222e] p-9 text-white">
              <div className="flex items-center justify-between text-xs uppercase tracking-[.14em] text-slate-300"><span>Project journey</span><span>0{chapter+1} / 04</span></div>
              <motion.div key={chapter} initial={reduced ? false : { opacity:0, scale:.96 }} animate={{ opacity:1, scale:1 }} transition={{ duration:reduced ? 0 : .3 }} className="relative my-14 flex aspect-square max-h-[250px] items-center justify-center">
                <div className="absolute h-[85%] w-[85%] rotate-45 border border-slate-500/50" />
                <div className="absolute h-[65%] w-[65%] rotate-45 border border-slate-400/50" />
                <Icon className="relative h-24 w-24 text-[#b4d8ec]" strokeWidth={1} />
              </motion.div>
              <p className="text-3xl font-semibold">{processSteps[chapter].title}</p>
              <p className="mt-3 text-sm text-slate-300">{deliverables[chapter]}</p>
              <div className="mt-9 grid grid-cols-4 gap-2">{processSteps.map((step, i) => <span key={step.title} className={`h-1 ${i <= chapter ? "bg-[#b4d8ec]" : "bg-slate-600"}`} />)}</div>
            </div>
          </div>
          <ol className="divide-y divide-slate-300">
            {processSteps.map(({ title, text, icon: StepIcon }, i) => (
              <li key={title} data-chapter={i} className="flex min-h-[190px] items-start gap-5 py-8 lg:min-h-[280px] lg:py-14">
                <span className="mt-1 text-xs font-semibold tracking-[.13em] text-slate-600">0{i+1}</span>
                <div>
                  <StepIcon className="mb-3 h-7 w-7 text-slate-700" strokeWidth={1.5} />
                  <h3 className="text-3xl font-semibold tracking-tight">{title}</h3>
                  <p className="mt-4 max-w-lg text-slate-700">{text}</p>
                  <p className="mt-5 border-l-2 border-slate-400 pl-3 text-sm font-semibold text-slate-700">Deliverable: {deliverables[i]}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
