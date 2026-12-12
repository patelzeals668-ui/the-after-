"use client";
import { useRef } from "react";
import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(useGSAP);
export default function EditorialMotion({children}:{children:ReactNode}){
 const root=useRef<HTMLDivElement>(null);const pathname=usePathname();
 useGSAP(()=>{gsap.registerPlugin(ScrollTrigger);const media=gsap.matchMedia();
 media.add("(prefers-reduced-motion: no-preference)",()=>{
  const targets=Array.from(root.current?.querySelectorAll<HTMLElement>("[data-editorial-art]")??[]);
  targets.forEach(el=>{const art=el.querySelector("svg");if(!art)return;
   gsap.fromTo(art,{scale:1.08,yPercent:-2},{scale:1,yPercent:2,ease:"none",scrollTrigger:{trigger:el,start:"top bottom",end:"bottom top",scrub:.5}});
  });
 });
 return()=>media.revert();},{scope:root,dependencies:[pathname],revertOnUpdate:true});
 return <div ref={root}>{children}</div>;
}
