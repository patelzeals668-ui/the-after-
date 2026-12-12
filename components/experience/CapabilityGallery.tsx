"use client";
import {useState} from "react";
import Link from "next/link";
import {ArrowUpRight,ArrowLeft,ArrowRight} from "lucide-react";
import {motion,AnimatePresence,useReducedMotion} from "framer-motion";
import {services} from "@/lib/data/services";
import {servicePhoto} from "@/lib/data/photography";
import Photography from "@/components/ui/Photography";
export default function CapabilityGallery(){
 const [active,setActive]=useState(0),reduced=useReducedMotion(),s=services[active];
 function select(i:number){setActive((i+services.length)%services.length)}
 return <section id="capabilities" className="v7-capabilities" aria-label="Engineering capabilities">
 <div className="v7-section-label">02 / WHAT WE MAKE</div><div className="v7-cap-title"><h2>Six disciplines.<br/><em>One ambition.</em></h2><p>Choose a discipline to see its purpose, capabilities and the work it can support.</p></div>
 <div className="v7-cap-grid"><nav aria-label="Choose a discipline">{services.map((item,i)=><button key={item.id} type="button" aria-pressed={i===active} onClick={()=>select(i)}><span>0{i+1}</span>{item.title}<ArrowUpRight size={17}/></button>)}</nav>
 <div className="v7-cap-display"><AnimatePresence initial={false} mode="wait"><motion.div key={s.id} initial={reduced?false:{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={reduced?undefined:{opacity:0}} transition={{duration:reduced?0:.25}}><div className="v7-cap-image"><Photography photo={servicePhoto(s.id)} sizes="(min-width:900px) 65vw,100vw" decorative/><span>0{active+1} / 0{services.length} · Context photography</span></div><div className="v7-cap-detail"><div><h3>{s.title}</h3><p>{s.description}</p></div><ul>{s.capabilities.slice(0,3).map(x=><li key={x}>{x}</li>)}</ul></div><Link href={"/services?service="+s.slug} className="v7-text-link">Discover this discipline <ArrowUpRight size={18}/></Link></motion.div></AnimatePresence><div className="v7-cap-nav"><button type="button" aria-label="Previous discipline" onClick={()=>select(active-1)}><ArrowLeft size={20}/></button><button type="button" aria-label="Next discipline" onClick={()=>select(active+1)}><ArrowRight size={20}/></button></div></div></div></section>
}
