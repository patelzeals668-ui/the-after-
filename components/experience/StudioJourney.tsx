"use client";
import {useState} from "react";
import {motion,AnimatePresence,useReducedMotion} from "framer-motion";
import {ArrowUpRight} from "lucide-react";
import Link from "next/link";
import {processSteps} from "@/lib/data/company";
import Photography from "@/components/ui/Photography";
import type {PhotoKey} from "@/lib/data/photography";
const photos:PhotoKey[]=["collaboration","workplace","engineers","infrastructure"];
const outputs=["Agreed problem statement, users and acceptance criteria.","System boundaries, risk register and delivery plan.","Working increments, review feedback and validation evidence.","Release preparation, documentation and handover."];
const participation=["Bring your objectives, existing processes and constraints.","Review trade-offs and agree which risks to resolve first.","Try increments and help prioritize the next iteration.","Review readiness, ownership and maintenance expectations."];
export default function StudioJourney({full=false}:{full?:boolean}){
 const [active,setActive]=useState(0),reduced=useReducedMotion(),step=processSteps[active];
 return <section className={"v7-journey "+(full?"v7-journey-full":"")} aria-label="Project delivery journey">
 <div className="v7-section-label">THE METHOD / 01—04</div><h2>Good work takes<br/><em>the right steps.</em></h2>
 <div className="v7-journey-track" role="group" aria-label="Select delivery stage">{processSteps.map((s,i)=><button type="button" key={s.title} aria-pressed={i===active} onClick={()=>setActive(i)}><span>0{i+1}</span><strong>{s.title}</strong></button>)}</div>
 <AnimatePresence initial={false} mode="wait"><motion.div key={active} className="v7-journey-scene" initial={reduced?false:{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:reduced?0:.3}}><figure><Photography photo={photos[active]} sizes="(min-width:900px) 55vw,100vw" decorative/><figcaption>Context photography</figcaption></figure><div className="v7-journey-copy"><span>STAGE 0{active+1} / 04</span><h3>{step.title}</h3><p>{step.text}</p><dl><dt>What you receive</dt><dd>{outputs[active]}</dd><dt>Your involvement</dt><dd>{participation[active]}</dd></dl><Link className="v7-text-link" href={full?"/contact":"/about"}>{full?"Discuss your project":"Meet the studio"} <ArrowUpRight size={18}/></Link></div></motion.div></AnimatePresence>
 </section>
}
