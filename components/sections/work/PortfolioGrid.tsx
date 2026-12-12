"use client";
import { useState } from "react";
import { motion,useReducedMotion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { caseStudies } from "@/lib/data/case-studies";
import { studyPhoto } from "@/lib/data/photography";
import Photography from "@/components/ui/Photography";
export default function PortfolioGrid(){
 const [category,setCategory]=useState("All");const reduced=useReducedMotion();const categories=["All",...new Set(caseStudies.map(item=>item.category))];const visible=category==="All"?caseStudies:caseStudies.filter(item=>item.category===category);
 return <><div className="studio-filters" role="group" aria-label="Filter concept studies">{categories.map(item=><button type="button" key={item} aria-pressed={item===category} onClick={()=>setCategory(item)}>{item}</button>)}</div>
 <div className="studio-work-grid" key={category}>{visible.map(study=><motion.article key={study.slug} initial={reduced?false:{y:10,opacity:0}} animate={{y:0,opacity:1}}><Link href={`/work/${study.slug}`} aria-label={`Explore ${study.title}`} className="studio-art-link"><Photography photo={studyPhoto(study.slug)} sizes="(min-width: 768px) 50vw, 100vw" decorative/></Link><div className="studio-work-caption"><div><span className="studio-index">{study.category} / Concept</span><h2>{study.title}</h2><p>{study.summary}</p><Link className="sandbox-link" href={`/work/${study.slug}`}>Explore interactive study <ArrowUpRight size={15}/></Link></div><Link className="studio-round" href={`/work/${study.slug}`} aria-label={`Explore ${study.title}`}><ArrowUpRight size={22}/></Link></div></motion.article>)}</div>
 <p className="mt-12 text-sm">Context photographs are illustrative, not images of completed client work.</p></>
}
