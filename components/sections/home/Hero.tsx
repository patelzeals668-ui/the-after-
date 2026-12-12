"use client";
import {useState} from "react";
import Link from "next/link";
import {ArrowDown,ArrowUpRight,ArrowLeft,ArrowRight,Plus} from "lucide-react";
import {motion,AnimatePresence,useReducedMotion} from "framer-motion";
import Photography from "@/components/ui/Photography";
import type {PhotoKey} from "@/lib/data/photography";
const scenes:{label:string;title:string;description:string;photo:PhotoKey;href:string;points:{label:string;detail:string}[]}[]=[
 {label:"Product engineering",title:"Make what comes next.",description:"Design and build software around the people who use it.",photo:"engineers",href:"/services?service=custom-software",points:[{label:"Discover",detail:"Understand users, business needs and constraints."},{label:"Build",detail:"Connect interface, application logic and data."},{label:"Validate",detail:"Test the product against real workflows."}]},
 {label:"AI & automation",title:"Technology at work.",description:"Make complex processes simpler, with people in control.",photo:"manufacturing",href:"/services?service=ai-automation",points:[{label:"Observe",detail:"Collect the information needed for a defined workflow."},{label:"Process",detail:"Use integrations and automation to route work."},{label:"Review",detail:"Keep human approval where decisions matter."}]},
 {label:"Cloud & architecture",title:"Built for what follows.",description:"Reliable foundations for systems that need to evolve.",photo:"infrastructure",href:"/services?service=cloud-devops",points:[{label:"Connect",detail:"Define stable service and integration boundaries."},{label:"Operate",detail:"Monitor workloads and understand system health."},{label:"Recover",detail:"Design recovery paths and validate failure handling."}]}
];
export default function Hero(){
 const [active,setActive]=useState(0);const [point,setPoint]=useState<number|null>(null);const reduced=useReducedMotion();const scene=scenes[active];
 function select(i:number){setActive((i+scenes.length)%scenes.length);setPoint(null)}
 return <section id="home" aria-label="Explore THE AFTER" className="scene-experience">
 <div className="scene-stage">
 <AnimatePresence initial={false}><motion.div key={scene.photo} className="scene-image" initial={reduced?false:{opacity:0,scale:1.045}} animate={{opacity:1,scale:1}} exit={{opacity:0}} transition={{duration:reduced?0:.65}}><Photography photo={scene.photo} priority={active===0} sizes="100vw" decorative/></motion.div></AnimatePresence>
 <div className="scene-shade" aria-hidden="true"/>
 <div className="studio-shell scene-layout">
 <div className="scene-top"><span>THE AFTER / ENGINEERING IN CONTEXT</span><span>0{active+1} — 03</span></div>
 <div className="scene-main">
 <div className="scene-copy"><AnimatePresence initial={false} mode="wait"><motion.div key={active} initial={reduced?false:{opacity:0,y:18}} animate={{opacity:1,y:0}} exit={reduced?undefined:{opacity:0,y:-8}} transition={{duration:reduced?0:.25}}><span className="studio-index">{scene.label}</span><h1>{scene.title}</h1><p>{scene.description}</p><Link href={scene.href} className="photo-cta">Explore capability <ArrowUpRight size={18}/></Link></motion.div></AnimatePresence></div>
 <div className="scene-explore"><span className="studio-index">Explore the workflow</span>{scene.points.map((p,i)=><button type="button" key={p.label} className="scene-point" aria-expanded={point===i} aria-controls={point===i?"scene-detail":undefined} onClick={()=>setPoint(point===i?null:i)}><span>0{i+1} / {p.label}</span><Plus size={18}/></button>)}<div className="scene-detail" id="scene-detail" aria-live="polite">{point===null?"Select a stage to understand how the system works.":scene.points[point].detail}</div></div>
 </div>
 <div className="scene-bottom"><a href="#services">Discover our services <ArrowDown size={16}/></a><div className="scene-arrows"><button type="button" aria-label="Previous scene" onClick={()=>select(active-1)}><ArrowLeft size={20}/></button><button type="button" aria-label="Next scene" onClick={()=>select(active+1)}><ArrowRight size={20}/></button></div></div>
 </div></div>
 <div className="studio-shell scene-tabs" role="group" aria-label="Choose a technology environment">{scenes.map((s,i)=><button type="button" key={s.label} aria-pressed={i===active} onClick={()=>select(i)}><span className="studio-index">0{i+1}</span>{s.label}<ArrowUpRight size={16}/></button>)}</div>
 </section>
}
