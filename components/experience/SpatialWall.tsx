"use client";
import {useState} from "react";
import Link from "next/link";
import {ArrowUpRight} from "lucide-react";
import {caseStudies} from "@/lib/data/case-studies";
import {studyPhoto} from "@/lib/data/photography";
import Photography from "@/components/ui/Photography";
export default function SpatialWall(){
 const [selected,setSelected]=useState(0);const [hovered,setHovered]=useState<number|null>(null);
 const current=caseStudies[selected],lit=hovered??selected;
 return <section id="services" className="spatial-showcase" aria-label="Interactive software showroom">
 <header className="experience-section-head"><span className="experience-kicker">02 / THE SHOWROOM</span><h2>Enter the work.</h2><p>Four illustrative software concepts. Select a window to illuminate its story, then enter the functional prototype.</p></header>
 <div className="spatial-room">
 <div className="spatial-wall" aria-hidden="true">{caseStudies.map((study,i)=><div key={study.slug} className="spatial-panel" data-lit={lit===i}><Photography photo={studyPhoto(study.slug)} sizes="(min-width:900px) 25vw,50vw" decorative/><span>0{i+1}</span></div>)}</div>
 <svg viewBox="0 0 1000 500" preserveAspectRatio="none" className="spatial-overlay" aria-hidden="true">{caseStudies.map((study,i)=><rect key={study.slug} x={i%2*500+18} y={Math.floor(i/2)*250+18} width={464} height={214} rx={2} fill="none" stroke={lit===i?"#f3eee0":"#ffffff20"} strokeWidth={lit===i?2:1} vectorEffect="non-scaling-stroke"/>)}</svg>
 <div className="spatial-targets" role="group" aria-label="Select a concept">{caseStudies.map((study,i)=><button type="button" key={study.slug} aria-pressed={selected===i} onPointerEnter={()=>setHovered(i)} onPointerLeave={()=>setHovered(null)} onFocus={()=>setHovered(i)} onBlur={()=>setHovered(null)} onClick={()=>setSelected(i)}><span className="spatial-marker">0{i+1}</span><span>{study.title}</span><ArrowUpRight size={20}/></button>)}</div>
 </div>
 <div className="spatial-detail" aria-live="polite"><span className="experience-kicker">0{selected+1} / {current.category}</span><div><h3>{current.title}</h3><p>{current.summary}</p></div><Link href={"/work/"+current.slug} className="experience-enter">Enter prototype <ArrowUpRight size={20}/></Link></div>
 <p className="experience-disclaimer">Context photographs, not completed client work. All prototypes use fictional data.</p>
 </section>
}
