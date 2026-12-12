"use client";

import { useRef,useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion,useReducedMotion } from "framer-motion";
import Link from "next/link";
import { ArrowDown,ArrowUpRight } from "lucide-react";
import StudioStage from "@/components/3d/StudioStage";
import { worlds } from "@/lib/data/editorial";

gsap.registerPlugin(useGSAP);
export default function Hero(){
 const root=useRef<HTMLElement>(null);const [progress,setProgress]=useState(0);const reduced=useReducedMotion();
 const chapter=Math.min(2,Math.floor(progress*3));const current=worlds[chapter];
 useGSAP(()=>{gsap.registerPlugin(ScrollTrigger);const media=gsap.matchMedia();media.add("(min-width: 900px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)",()=>{
   ScrollTrigger.create({trigger:root.current,start:"top top",end:"bottom bottom",onUpdate:self=>setProgress(self.progress)});
   return()=>setProgress(0);
 });return()=>media.revert();},{scope:root});
 return <section id="home" ref={root} className="world-scroll">
   <div className="world-sticky">
     <div className="world-meta"><span>THE AFTER / Technology studio</span><span>Ideas today. A better tomorrow.</span></div>
     <div className="world-grid">
       <div className="world-copy">
         <span className="studio-index">{current.label}</span>
         <motion.h1 key={current.title} initial={reduced?false:{y:16,opacity:0}} animate={{y:0,opacity:1}} transition={{duration:reduced?0:.4}}>{current.title}</motion.h1>
         <p>{current.description}</p>
         <Link className="studio-link" href={`/services?service=${current.service}`}>Discover the approach <ArrowUpRight size={18}/></Link>
       </div>
       <div className="world-visual"><StudioStage progress={progress}/><div className="world-annotation"><span>FIG. 01</span><span>Connected digital systems / Concept</span></div></div>
     </div>
     <div className="world-footer"><span>0{chapter+1} / 03</span><div className="world-progress" aria-hidden><span style={{width:`${(progress*100)}%`}}/></div><a href="#services">Explore services <ArrowDown size={16}/></a></div>
   </div>
   <div className="world-mobile-chapters">{worlds.slice(1).map(item=><article key={item.service}><span className="studio-index">{item.label}</span><h2>{item.title}</h2><p>{item.description}</p><Link className="studio-link" href={`/services?service=${item.service}`}>Discover the approach <ArrowUpRight size={16}/></Link></article>)}</div>
 </section>;
}
