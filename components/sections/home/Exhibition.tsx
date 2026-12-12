"use client";
import {useRef,useState} from "react";
import type {PointerEvent} from "react";
import Link from "next/link";
import {ArrowDown,ArrowUpRight,ArrowLeft,ArrowRight} from "lucide-react";
import {AnimatePresence,motion,useReducedMotion,useScroll,useMotionValueEvent} from "framer-motion";
import Photography from "@/components/ui/Photography";
import type {PhotoKey} from "@/lib/data/photography";
const worlds:{name:string;title:string;caption:string;photo:PhotoKey;href:string;label:string;points:{x:number;y:number;name:string;detail:string}[]}[]=[
 {name:"Digital products",title:"From idea to interface.",caption:"Useful software begins with understanding the people and processes behind it.",photo:"engineers",href:"/work/operations-workbench",label:"Explore an operations prototype",points:[{x:30,y:38,name:"The interface",detail:"Build around the decisions users actually need to make."},{x:70,y:66,name:"The workflow",detail:"Connect tasks, information and integrations into a useful experience."}]},
 {name:"Intelligent operations",title:"Connect the real world.",caption:"Bring operational data and human decisions into the same workflow.",photo:"manufacturing",href:"/work/connected-operations",label:"Explore an equipment-event prototype",points:[{x:27,y:60,name:"Data capture",detail:"Collect and normalize signals with a clear system boundary."},{x:72,y:37,name:"Human review",detail:"Show meaningful events and let people review them without controlling machinery."}]},
 {name:"Infrastructure",title:"Built to keep going.",caption:"Technology that can be maintained, observed and adapted.",photo:"infrastructure",href:"/services?service=cloud-devops",label:"Explore cloud engineering",points:[{x:37,y:37,name:"Service boundaries",detail:"Design independently maintainable components and integration contracts."},{x:76,y:65,name:"Reliability",detail:"Plan for observability, recovery and operational ownership."}]},
 {name:"Commerce",title:"Make every step count.",caption:"Connect the customer journey with the operations that support it.",photo:"commerce",href:"/work/commerce-platform",label:"Explore an order workflow",points:[{x:32,y:48,name:"Customer journey",detail:"Make discovery and checkout understandable."},{x:72,y:64,name:"Fulfilment",detail:"Make order status and handoffs visible."}]}
];
export default function Exhibition(){
 const track=useRef<HTMLElement>(null);const frame=useRef<HTMLDivElement>(null);
 const [active,setActive]=useState(0);const [detail,setDetail]=useState<number|null>(null);
 const reduced=useReducedMotion();const {scrollYProgress}=useScroll({target:track,offset:["start start","end end"]});
 const world=worlds[active];
 useMotionValueEvent(scrollYProgress,"change",value=>{
  if(reduced||typeof window==="undefined"||!window.matchMedia("(min-width: 900px) and (min-height: 650px)").matches)return;
  const next=Math.min(worlds.length-1,Math.max(0,Math.floor(value*worlds.length)));
  setActive(previous=>previous===next?previous:next);
 });
 function choose(i:number){const next=(i+worlds.length)%worlds.length;setActive(next);setDetail(null);
  if(!reduced&&window.matchMedia("(min-width: 900px) and (min-height: 650px)").matches&&track.current){
   const top=track.current.getBoundingClientRect().top+window.scrollY;
   const distance=track.current.offsetHeight-window.innerHeight;
   window.scrollTo({top:top+distance*(next+.45)/worlds.length,behavior:"auto"});
  }
 }
 function move(event:PointerEvent<HTMLDivElement>){if(reduced||event.pointerType==="touch")return;const r=event.currentTarget.getBoundingClientRect();frame.current?.style.setProperty("--pan-x",((event.clientX-r.left)/r.width-.5)*-18+"px");frame.current?.style.setProperty("--pan-y",((event.clientY-r.top)/r.height-.5)*-18+"px");}
 return <section id="services" className="exhibit-track" ref={track} aria-label="Interactive technology exhibition">
 <div className="exhibit-sticky">
 <div className="exhibit-rail"><span>THE AFTER / EXHIBITION 01</span><span>CONCEPT ENVIRONMENTS — NOT CLIENT PROJECTS</span></div>
 <div className="exhibit-grid">
 <div className="exhibit-information">
 <div className="exhibit-index"><span>0{active+1}</span><span>/ 0{worlds.length}</span></div>
 <AnimatePresence initial={false} mode="wait"><motion.div key={world.name} initial={reduced?false:{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={reduced?undefined:{opacity:0,y:-8}} transition={{duration:reduced?0:.24}}><p className="exhibit-kicker">{world.name}</p><h2>{world.title}</h2><p className="exhibit-description">{world.caption}</p><Link className="exhibit-action" href={world.href}>{world.label}<ArrowUpRight size={19}/></Link></motion.div></AnimatePresence>
 <div className="exhibit-navigator"><button type="button" aria-label="Previous environment" onClick={()=>choose(active-1)}><ArrowLeft size={21}/></button><div className="exhibit-meter" aria-hidden="true">{worlds.map((w,i)=><span key={w.name} data-current={i===active}/>)}</div><button type="button" aria-label="Next environment" onClick={()=>choose(active+1)}><ArrowRight size={21}/></button></div>
 </div>
 <div className="exhibit-picture" onPointerMove={move} onPointerLeave={()=>{frame.current?.style.setProperty("--pan-x","0px");frame.current?.style.setProperty("--pan-y","0px")}}>
 <div className="exhibit-pan" ref={frame}><AnimatePresence initial={false}><motion.div className="exhibit-image" key={world.photo} initial={reduced?false:{opacity:0,scale:1.045}} animate={{opacity:1,scale:1}} exit={{opacity:0}} transition={{duration:reduced?0:.6}}><Photography photo={world.photo} sizes="(min-width:900px) 67vw,100vw" decorative/></motion.div></AnimatePresence></div>
 <div className="exhibit-photo-tag">0{active+1} / {world.name} <span>Context photography</span></div>
 <div key={active} className="exhibit-hotspots">{world.points.map((p,i)=><button key={p.name} type="button" className="exhibit-hotspot" style={{left:p.x+"%",top:p.y+"%"}} aria-label={p.name} aria-expanded={detail===i} onClick={()=>setDetail(detail===i?null:i)}><span>0{i+1}</span><span className="exhibit-hotspot-label">{p.name}</span></button>)}</div>
 <div className="exhibit-note" aria-live="polite">{detail!==null&&world.points[detail]?<><strong>{world.points[detail].name}</strong><p>{world.points[detail].detail}</p></>:<span>Select a numbered point to explore.</span>}</div>
 </div></div>
 <div className="exhibit-tabs" role="group" aria-label="Select an environment">{worlds.map((w,i)=><button key={w.name} type="button" aria-pressed={active===i} onClick={()=>choose(i)}><span>0{i+1}</span>{w.name}</button>)}</div>
 </div></section>
}
