"use client";

import dynamic from "next/dynamic";
import { useRef,useEffect,useState } from "react";
import { useReducedMotion } from "framer-motion";
import { useWebGLSupport } from "@/hooks/useWebGLSupport";
import SceneBoundary from "./SceneBoundary";
const World = dynamic(()=>import("./StudioWorld"),{ssr:false});

function Still(){return <svg viewBox="0 0 800 580" className="studio-still" aria-hidden="true">
  <defs><linearGradient id="studio-plinth" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#ddd0ba"/><stop offset="1" stopColor="#92836e"/></linearGradient></defs>
  <ellipse cx="410" cy="470" rx="280" ry="66" fill="#5c5140" opacity=".16"/>
  <path d="M80 377 390 242 725 373 410 518Z" fill="url(#studio-plinth)"/><path d="M80 377 410 518 410 538 80 397Z" fill="#a69a83"/><path d="M410 518 725 373 725 393 410 538Z" fill="#7f7564"/>
  <path d="M147 295 342 221 477 273 280 351Z" fill="#c9c3ab"/><path d="M147 295 280 351 280 401 147 345Z" fill="#99977d"/><path d="M280 351 477 273 477 323 280 401Z" fill="#80856b"/>
  <path d="M188 137 385 80 385 234 188 294Z" fill="#37392f"/><path d="M200 149 373 99 373 223 200 275Z" fill="#eee6d5"/><path d="M211 157 252 145 252 246 211 259Z" fill="#bdad97"/><path d="M267 151 357 125 357 140 267 166Z" fill="#4b4b3c"/>{[0,1,2].map(i=><path key={i} d={`M268 ${177+i*23} 356 ${151+i*23} 356 ${163+i*23} 268 ${189+i*23}Z`} fill={i===1?"#8a9174":"#b79378"}/>)}
  <path d="M286 263 301 259 301 311 286 316Z" fill="#79644e"/>
  <path d="M486 292 592 251 661 284 553 327Z" fill="#c9b79c"/><path d="M486 292 553 327 553 393 486 357Z" fill="#aa9579"/><path d="M553 327 661 284 661 350 553 393Z" fill="#8e7c63"/>
  <path d="M523 178 577 157 577 293 523 315Z" fill="#3b3c31"/><path d="M530 187 570 171 570 285 530 301Z" fill="#e8ddc7"/><path d="M537 203 563 193 563 229 537 239Z" fill="#9c7659"/>
  {[0,1,2,3].map(i=><g key={i} transform={`translate(0 ${-i*32})`}><path d="M465 213 559 178 623 202 529 241Z" fill="#706e5c"/><path d="M465 213 529 241 529 264 465 236Z" fill="#3d4034"/><path d="M529 241 623 202 623 225 529 264Z" fill="#857055"/><path d="M477 224 510 238" stroke="#c6c7a9" strokeWidth="4"/></g>)}
</svg>;}

export default function StudioStage({progress}:{progress:number}){
 const {supported,checked}=useWebGLSupport();const reduced=useReducedMotion();const [active,setActive]=useState(false);const [failed,setFailed]=useState(false);const node=useRef<HTMLDivElement>(null);
 useEffect(()=>{if(!node.current)return;if(typeof IntersectionObserver==="undefined"){setActive(true);return;}const observer=new IntersectionObserver(([entry])=>setActive(entry.isIntersecting),{rootMargin:"100px"});observer.observe(node.current);return()=>observer.disconnect();},[]);
 return <div ref={node} className="studio-stage-visual" aria-hidden="true">{checked&&supported&&!reduced&&!failed&&active?<SceneBoundary label="Concept studio" fallback={<Still/>} onError={()=>setFailed(true)}><World progress={progress}/></SceneBoundary>:<Still/>}</div>;
}
