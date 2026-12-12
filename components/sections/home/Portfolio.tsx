import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { caseStudies } from "@/lib/data/case-studies";

export default function Portfolio() {
  return (
    <section id="portfolio" className="bg-[#101c25] py-20 lg:py-28">
      <div className="container">
        <div className="flex flex-wrap items-end justify-between gap-8 border-b border-white/20 pb-10">
          <div><span className="text-xs font-semibold uppercase tracking-[.18em] text-slate-400">04 / Engineering in context</span>
            <h2 className="mt-5 text-4xl font-semibold tracking-[-.05em] text-white sm:text-6xl">See the possibilities.</h2>
            <p className="mt-4 max-w-xl text-slate-300">Illustrative concept studies, not commissioned client engagements. Explore the business challenges and proposed engineering approaches.</p></div>
          <Link href="/work" className="inline-flex items-center gap-2 border-b border-slate-400 pb-2 text-sm font-semibold text-white">All concepts <ArrowUpRight size={17} /></Link>
        </div>
        <div className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-2">
          {caseStudies.map((study, index) => (
            <article key={study.slug} className="group min-w-0">
              <Link href={`/work/${study.slug}`} className="block overflow-hidden border border-white/15" aria-label={`Explore ${study.title}`}>
                <Image src={study.image} alt="" placeholder="blur" sizes="(min-width: 768px) 50vw, 100vw" className="aspect-[16/10] h-auto w-full object-cover transition-transform duration-700 group-hover:scale-[1.035] motion-reduce:transition-none motion-reduce:group-hover:scale-100" />
              </Link>
              <div className="mt-5 flex items-start justify-between gap-4">
                <div><p className="text-xs uppercase tracking-[.13em] text-slate-400">0{index+1} / {study.category} / Concept</p>
                  <h3 className="mt-3 text-2xl font-semibold text-white">{study.title}</h3>
                  <p className="mt-2 text-sm text-slate-300">{study.summary}</p></div>
                <Link href={`/work/${study.slug}`} aria-label={`Read ${study.title}`} className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-slate-500 text-white hover:bg-white hover:text-slate-900"><ArrowUpRight size={20} /></Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
