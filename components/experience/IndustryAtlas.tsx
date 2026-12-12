"use client";
import {useState} from "react";
import Link from "next/link";
import {ArrowUpRight} from "lucide-react";
import {motion,AnimatePresence,useReducedMotion} from "framer-motion";
import {industries} from "@/lib/data/industries";
import {industryPhotos} from "@/lib/data/photography";
import Photography from "@/components/ui/Photography";
export default function IndustryAtlas({full=false}:{full?:boolean}){
 const [active,setActive]=useState(0),[mode,setMode]=useState<"challenges"|"solutions"|"requirements">("challenges"),reduced=useReducedMotion(),item=industries[active],photo=industryPhotos[item.slug];
 return <section className={"v7-atlas "+(full?"v7-atlas-full":"")} aria-label="Industry atlas"><header><span className="v7-section-label">CONTEXT / SECTOR ATLAS</span><h2>Different worlds.<br/><em>Real problems.</em></h2><p>Explore the challenges and engineering considerations for a specific industry.</p></header>
 <div className="v7-atlas-grid"><div className="v7-atlas-index" role="group" aria-label="Select industry">{industries.map((s,i)=><button type="button" key={s.slug} aria-pressed={active===i} onClick={()=>{setActive(i);setMode("challenges")}}><span>{String(i+1).padStart(2,"0")}</span>{s.name}<ArrowUpRight size={17}/></button>)}</div>
 <AnimatePresence mode="wait" initial={false}><motion.article key={item.slug} initial={reduced?false:{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0}} transition={{duration:reduced?0:.25}} className="v7-atlas-scene">
 {photo?<figure><Photography photo={photo} sizes="(min-width:900px) 65vw,100vw" decorative/><figcaption>Industry context photography</figcaption></figure>:<div className="v7-atlas-type" aria-hidden="true"><span>{String(active+1).padStart(2,"0")}</span><strong>{item.name}</strong></div>}
 <div className="v7-atlas-body"><h3>{item.name}</h3><p>{item.overview}</p><div className="v7-atlas-modes" role="group" aria-label="Industry topic">{(["challenges","solutions","requirements"] as const).map(x=><button type="button" key={x} aria-pressed={mode===x} onClick={()=>setMode(x)}>{x}</button>)}</div><ul aria-live="polite">{item[mode].map(x=><li key={x}>{x}</li>)}</ul><Link className="v7-text-link" href={full?"#"+item.slug:"/industries#"+item.slug}>Explore sector details <ArrowUpRight size={18}/></Link></div></motion.article></AnimatePresence></div></section>
}
