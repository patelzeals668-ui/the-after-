"use client";
import {useRef,useState} from "react";
import type {PointerEvent} from "react";
import Link from "next/link";
import {motion,useReducedMotion} from "framer-motion";
import {ArrowUpRight,Minus,Plus,RotateCcw} from "lucide-react";
const zones=[
 {id:"capture",label:"01 / Capture",x:55,y:55,w:270,h:180,service:"ai-automation",description:"Connect data sources and normalize signals without changing production controls.",nodes:["Equipment events","Documents","Business APIs"]},
 {id:"process",label:"02 / Process",x:375,y:55,w:270,h:180,service:"custom-software-development",description:"Route data and work through explicit rules and integration boundaries.",nodes:["Validation","Workflow engine","Data storage"]},
 {id:"experience",label:"03 / Experience",x:55,y:285,w:270,h:180,service:"web-mobile-development",description:"Deliver useful views and decisions to the people working with the system.",nodes:["Operations dashboard","Review queue","User interface"]},
 {id:"operate",label:"04 / Operate",x:375,y:285,w:270,h:180,service:"cloud-devops",description:"Monitor health, define recovery and make ownership clear.",nodes:["Observability","Access management","Recovery plan"]}
];
const initial={x:0,y:0,scale:1};
export default function SystemMap(){
 const [zone,setZone]=useState<number|null>(null),[chosen,setChosen]=useState<string[]>([]),[view,setView]=useState(initial),[dragging,setDragging]=useState(false);
 const drag=useRef<{x:number;y:number;startX:number;startY:number}|null>(null),svg=useRef<SVGSVGElement>(null),reduced=useReducedMotion();
 const selected=zone===null?null:zones[zone];
 function select(i:number){setZone(i);const z=zones[i],scale=1.65;setView({scale,x:350-(z.x+z.w/2)*scale,y:260-(z.y+z.h/2)*scale})}
 function reset(){setZone(null);setView(initial)}
 function zoom(delta:number){setView(v=>{const scale=Math.min(2.5,Math.max(1,v.scale+delta));return{scale,x:350-(350-v.x)*scale/v.scale,y:260-(260-v.y)*scale/v.scale}})}
 function start(e:PointerEvent<SVGSVGElement>){if((e.target as Element).closest("[data-zone]"))return;drag.current={x:e.clientX,y:e.clientY,startX:view.x,startY:view.y};setDragging(true);e.currentTarget.setPointerCapture(e.pointerId)}
 function move(e:PointerEvent<SVGSVGElement>){const d=drag.current,rect=svg.current?.getBoundingClientRect();if(!d||!rect)return;setView(v=>({...v,x:d.startX+(e.clientX-d.x)*700/rect.width,y:d.startY+(e.clientY-d.y)*520/rect.height}))}
 function stop(){drag.current=null;setDragging(false)}
 function toggle(id:string){setChosen(old=>old.includes(id)?old.filter(x=>x!==id):[...old,id])}
 return <section className="system-map-section" aria-label="Interactive architecture map">
 <header className="experience-section-head"><span className="experience-kicker">04 / SYSTEM MAP</span><h2>Explore the whole system.</h2><p>Select an area to zoom into its components. Choose the capabilities you want to explore. This is a fictional system map, not a live deployment.</p></header>
 <div className="system-map-grid"><div className="system-map-viewport"><div className="map-tools"><button type="button" onClick={()=>zoom(.25)} aria-label="Zoom in"><Plus size={18}/></button><button type="button" onClick={()=>zoom(-.25)} aria-label="Zoom out"><Minus size={18}/></button><button type="button" onClick={reset} aria-label="Reset map"><RotateCcw size={18}/></button></div>
 <svg ref={svg} viewBox="0 0 700 520" role="img" aria-label="Four interconnected engineering zones. Use adjacent controls to select a zone." onPointerDown={start} onPointerMove={move} onPointerUp={stop} onPointerCancel={stop} className={dragging?"map-dragging":""}>
 <defs><pattern id="map-grid-v6" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#d4d6cd" strokeWidth=".6"/></pattern></defs><rect width="700" height="520" fill="#e9eae4"/><rect width="700" height="520" fill="url(#map-grid-v6)"/>
 <motion.g animate={{x:view.x,y:view.y,scale:view.scale}} style={{originX:0,originY:0}} transition={{duration:reduced||dragging?0:.35,ease:[.22,1,.36,1]}}>
 <path d="M325 145H375M190 235V285M510 235V285M325 375H375" fill="none" stroke="#646c62" strokeWidth="3" strokeDasharray="8 5"/>
 {zones.map((z,i)=><g key={z.id} data-zone="true" onClick={()=>select(i)} className="map-zone"><rect x={z.x} y={z.y} width={z.w} height={z.h} rx="4" fill={zone===i?"#d6e1cf":"#f8f8f3"} stroke={zone===i?"#36513b":"#9a9f94"} strokeWidth={zone===i?2.5:1}/><text x={z.x+16} y={z.y+26} fill="#1d261e" fontSize="13" fontWeight="600">{z.label}</text>{z.nodes.map((node,j)=><g key={node}><rect x={z.x+16} y={z.y+46+j*39} width={z.w-32} height="30" rx="2" fill={chosen.includes(z.id+":"+node)?"#415c44":"#e5e8df"} stroke="#bcc1b6"/><text x={z.x+27} y={z.y+65+j*39} fill={chosen.includes(z.id+":"+node)?"#fff":"#253028"} fontSize="11">{node}</text><circle cx={z.x+z.w-29} cy={z.y+61+j*39} r="3" fill={chosen.includes(z.id+":"+node)?"#c4efba":"#7a8975"}/></g>)}</g>)}
 </motion.g></svg></div>
 <div className="system-map-controls"><div className="map-zone-index" role="group" aria-label="Choose system zone">{zones.map((z,i)=><button type="button" key={z.id} aria-pressed={zone===i} onClick={()=>select(i)}>{z.label}<ArrowUpRight size={16}/></button>)}</div>
 {selected?<div className="map-zone-detail"><h3>{selected.label.split(" / ")[1]}</h3><p>{selected.description}</p><fieldset><legend>Explore components</legend>{selected.nodes.map(node=><label key={node}><input type="checkbox" checked={chosen.includes(selected.id+":"+node)} onChange={()=>toggle(selected.id+":"+node)}/>{node}</label>)}</fieldset><Link href={"/contact?service="+selected.service} className="experience-enter">Discuss this capability <ArrowUpRight size={17}/></Link></div>:<div className="map-zone-detail"><h3>Choose an area.</h3><p>Zoom using the map controls or choose a zone from the index.</p></div>}
 <div className="map-count" aria-live="polite">{chosen.length} components selected <button type="button" onClick={()=>setChosen([])} disabled={!chosen.length}>Clear</button></div></div></div>
 </section>
}
