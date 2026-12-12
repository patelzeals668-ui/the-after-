import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { services } from "@/lib/data/services";

export default function Services() {
  return (
    <section id="services" className="bg-[#f1f2ef] py-20 text-[#14232d] lg:py-28">
      <div className="container">
        <div className="grid gap-8 border-b border-slate-300 pb-12 md:grid-cols-2 md:items-end">
          <div><span className="text-xs font-semibold uppercase tracking-[.18em] text-slate-600">02 / Capabilities</span>
            <h2 className="mt-5 text-4xl font-semibold leading-[1.04] tracking-[-.05em] sm:text-6xl">Your challenge.<br />Our engineering.</h2></div>
          <p className="max-w-lg text-base text-slate-600 md:justify-self-end">Choose the outcome you need. We shape the architecture, implementation and delivery around the people and systems that will use it.</p>
        </div>
        <div>
          {services.map(({ id, slug, title, description, benefits, icon: Icon }, index) => (
            <article key={id} className="group grid gap-4 border-b border-slate-300 py-7 md:grid-cols-[.35fr_1.5fr_1.5fr_auto] md:items-center md:gap-7">
              <span className="flex items-center gap-3 text-xs font-semibold text-slate-600"><span>0{index+1}</span><Icon className="h-6 w-6 text-slate-700" strokeWidth={1.5} /></span>
              <h3 className="text-2xl font-semibold tracking-tight">{title}</h3>
              <div><p className="text-sm text-slate-700">{description}</p><p className="mt-2 text-xs text-slate-600">{benefits[0]}</p></div>
              <Link href={`/services?service=${encodeURIComponent(slug)}`} aria-label={`Explore ${title}`} className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-400 text-slate-900 transition-colors hover:bg-slate-900 hover:text-white"><ArrowUpRight size={20} /></Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
