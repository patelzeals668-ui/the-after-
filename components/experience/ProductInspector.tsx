"use client";
import {useState} from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import {ArrowUpRight,RotateCcw} from "lucide-react";
import type {DeviceProps} from "./DeviceScene";
import SceneBoundary from "@/components/3d/SceneBoundary";
import Photography from "@/components/ui/Photography";
const Scene=dynamic(()=>import("./DeviceScene"),{ssr:false,loading:()=> <div className="inspector-placeholder"><Photography photo="infrastructure" decorative/><span>Loading interactive model…</span></div>});
const custom=Boolean(process.env.NEXT_PUBLIC_EXPERIENCE_MODEL);
export default function ProductInspector(){
 const [started,setStarted]=useState(false),[finish,setFinish]=useState<DeviceProps["finish"]>("graphite"),[view,setView]=useState<DeviceProps["view"]>("angle"),[zoom,setZoom]=useState(1),[revision,setRevision]=useState(0);
 const [failed,setFailed]=useState(false);
 function reset(){setFinish("graphite");setView("angle");setZoom(1);setRevision(n=>n+1);setFailed(false)}
 return <section className="inspector-section" aria-label="Interactive infrastructure model">
 <header className="experience-section-head"><span className="experience-kicker">03 / PRODUCT INSPECTION</span><h2>Look closer.</h2><p>Explore a conceptual edge-computing enclosure. Rotate, inspect the connections and compare the finishes. Not a manufactured product.</p></header>
 <div className="inspector-grid"><div className="inspector-stage">{started&&!failed?<SceneBoundary key={revision} label="Interactive model" onError={()=>setFailed(true)}><Scene finish={finish} view={view} zoom={zoom}/></SceneBoundary>:<div className="inspector-placeholder"><Photography photo="infrastructure" sizes="(min-width:900px) 70vw,100vw" decorative/><div className="inspector-overlay"><span>{failed?"3D is not available on this device.":"Interactive 360° model"}</span><button type="button" onClick={()=>{setFailed(false);setStarted(true);setRevision(n=>n+1)}}>{failed?"Retry 3D":"Activate 3D viewer"} <ArrowUpRight size={18}/></button></div></div>}</div>
 <div className="inspector-controls"><span className="experience-kicker">EDGE / CONCEPT 01</span><h3>Infrastructure, examined.</h3><p>{custom?"Custom GLB/GLTF model supplied by the site operator.":"Original procedural enclosure model, using physical materials and studio lighting."}</p>
 {!custom&&<fieldset disabled={!started||failed}><legend>Material finish</legend><div className="finish-list">{(["graphite","silver","bronze"] as const).map(f=><button type="button" key={f} data-finish={f} aria-pressed={f===finish} onClick={()=>setFinish(f)}><span/>{f}</button>)}</div></fieldset>}
 <fieldset disabled={!started||failed}><legend>Camera angle</legend><div className="inspector-views">{(["angle","front","side","rear"] as const).map(v=><button type="button" key={v} aria-pressed={view===v} onClick={()=>{setView(v);setRevision(n=>n+1)}}>{v}</button>)}</div><label className="inspector-zoom">Zoom <input type="range" min={.8} max={1.65} step={.05} value={zoom} onChange={e=>setZoom(Number(e.target.value))}/></label><button type="button" onClick={reset} className="inspector-reset"><RotateCcw size={16}/> Reset view</button></fieldset><Link href="/services?service=cloud-devops" className="experience-enter">Explore infrastructure <ArrowUpRight size={18}/></Link>
 </div></div><p className="experience-disclaimer">Drag to rotate after activation. A single on-demand WebGL canvas is used; photography is the fallback.</p>
 </section>
}
