"use client";
import {useEffect,useRef,useState} from "react";
import Link from "next/link";
import {ArrowDown,ArrowUpRight} from "lucide-react";
import gsap from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
const COUNT=48,PER=16;
const chapters=[
 {title:"Ideas become products.",description:"Product engineering, software and digital experiences.",image:"/images/hero.jpg",href:"/services?service=custom-software-development"},
 {title:"Data becomes action.",description:"Intelligent workflows and connected industrial operations.",image:"/images/manufacturing.jpg",href:"/services?service=ai-automation"},
 {title:"Systems become foundations.",description:"Cloud infrastructure, architecture and dependable operations.",image:"/images/cloud.jpg",href:"/services?service=cloud-devops"}
];
const frames=Array.from({length:COUNT},(_,i)=>"/experience/generated/"+String(i).padStart(3,"0")+".webp");
export default function SequenceFilm(){
 const root=useRef<HTMLElement>(null),canvas=useRef<HTMLCanvasElement>(null),scrub=useRef<ScrollTrigger|null>(null);
 const requested=useRef(0),renderFrame=useRef<(n:number)=>void>(()=>{});
 const [frame,setFrame]=useState(0),[ready,setReady]=useState(false),[source,setSource]=useState<"loading"|"frames"|"photos">("loading");
 const chapter=chapters[Math.floor(frame/PER)];
 useEffect(()=>{
  gsap.registerPlugin(ScrollTrigger);
  const el=canvas.current,section=root.current;if(!el||!section)return;
  const ctx=el.getContext("2d");if(!ctx)return;
  let disposed=false,epoch=0;
  const cache=new Map<number,HTMLImageElement>(),fallback=new Map<number,HTMLImageElement>(),loading=new Set<number>();
  let hasFrames=false;
  function paint(n:number){
   if(disposed||!el||!ctx)return;
   const image=cache.get(n)??fallback.get(Math.floor(n/PER));if(!image||!image.naturalWidth)return;
   const w=el.width,h=el.height;
   const zoom=cache.has(n)?1:1+.12*((n%PER)/(PER-1));
   const scale=Math.max(w/image.naturalWidth,h/image.naturalHeight)*zoom;
   const dw=image.naturalWidth*scale,dh=image.naturalHeight*scale;
   ctx.clearRect(0,0,w,h);ctx.drawImage(image,(w-dw)/2,(h-dh)/2,dw,dh);setReady(true);
  }
  function request(n:number){if(!hasFrames||loading.has(n)||cache.has(n)||n<0||n>=COUNT)return;loading.add(n);const img=new Image();img.onload=()=>{loading.delete(n);if(disposed)return;cache.set(n,img);if(n===requested.current)paint(n)};img.onerror=()=>{loading.delete(n)};img.src=frames[n]}
  function draw(n:number){n=Math.max(0,Math.min(COUNT-1,Math.round(n)));requested.current=n;setFrame(n);paint(n);for(const offset of [0,1,-1,2,-2,3,-3,4])request(n+offset)}
  renderFrame.current=draw;
  chapters.forEach((c,i)=>{const image=new Image();image.onload=()=>{if(disposed)return;fallback.set(i,image);if(Math.floor(requested.current/PER)===i)paint(requested.current)};image.src=c.image});
  const controller=new AbortController();
  fetch("/experience/generated/manifest.json",{signal:controller.signal}).then(response=>{if(!response.ok)throw Error("no frames");return response.json()}).then(manifest=>{if(disposed)return;if(manifest.count!==COUNT)throw Error("unexpected sequence");hasFrames=true;setSource("frames");draw(requested.current);const token=++epoch;let next=0;function preload(){if(disposed||token!==epoch)return;for(let i=0;i<4&&next<COUNT;i++)request(next++);if(next<COUNT)window.setTimeout(preload,120)}preload()}).catch(()=>{if(!disposed)setSource("photos")});
  const resize=()=>{if(!el)return;const rect=el.getBoundingClientRect(),dpr=Math.min(window.devicePixelRatio||1,1.5);el.width=Math.max(1,Math.round(rect.width*dpr));el.height=Math.max(1,Math.round(rect.height*dpr));paint(requested.current)};
  const ro=new ResizeObserver(resize);ro.observe(el);resize();
  const media=gsap.matchMedia();
  media.add("(min-width: 900px) and (min-height: 650px) and (prefers-reduced-motion: no-preference)",()=>{
   const playhead={value:0};
   const tween=gsap.to(playhead,{value:COUNT-1,ease:"none",onUpdate:()=>draw(playhead.value),scrollTrigger:{trigger:section,start:"top 72px",end:"bottom bottom",scrub:.32,invalidateOnRefresh:true}});
   scrub.current=tween.scrollTrigger??null;
   return()=>{scrub.current=null;tween.kill()};
  });
  return()=>{disposed=true;epoch++;controller.abort();ro.disconnect();media.revert();renderFrame.current=()=>{};cache.clear();fallback.clear()};
 },[]);
 function seek(value:number){const trigger=scrub.current;if(trigger){trigger.scroll(trigger.start+(trigger.end-trigger.start)*value/(COUNT-1));ScrollTrigger.update()}else renderFrame.current(value)}
 return <section ref={root} className="film-track" aria-label="Scroll-driven technology film">
 <div className="film-sticky"><div className="film-screen" style={{backgroundImage:"url("+chapter.image+")"}}>
 <canvas ref={canvas} className={ready?"film-canvas ready":"film-canvas"} aria-hidden="true"/><div className="film-vignette"/>
 <div className="film-top"><span>THE AFTER / FIELD NOTES</span><span>0{Math.floor(frame/PER)+1} — 03</span></div>
 <div className="film-content"><span className="film-label">Software / AI / Infrastructure</span><h1>{chapter.title}</h1><p>{chapter.description}</p><Link href={chapter.href} className="film-link">Discover capability <ArrowUpRight size={18}/></Link></div>
 <div className="film-bottom"><div className="film-controls"><label htmlFor="film-seek">Explore the film</label><input id="film-seek" type="range" min={0} max={COUNT-1} value={frame} onChange={event=>seek(Number(event.target.value))}/><span>{String(frame+1).padStart(2,"0")} / {COUNT}</span></div><a href="#capabilities">Explore our disciplines <ArrowDown size={18}/></a></div>
 </div><div className="film-caption"><span>Context photography · original camera-crop sequence</span><span>{source==="frames"?"Canvas / numbered WebP frames":source==="photos"?"Canvas / photo fallback":"Preparing local frames"}</span></div></div>
 </section>
}
