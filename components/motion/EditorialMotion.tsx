"use client";
import { useRef } from "react";
import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(useGSAP);
export default function EditorialMotion({children}:{children:ReactNode}) {
  const root=useRef<HTMLDivElement>(null);
  const pathname=usePathname();
  useGSAP(()=>{
    gsap.registerPlugin(ScrollTrigger);
    const media=gsap.matchMedia();
    media.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)",()=>{
      root.current?.querySelectorAll<HTMLElement>("[data-photo-motion]").forEach(frame=>{
        const img=frame.querySelector("img");
        if(!img)return;
        gsap.fromTo(img,{scale:1.10,yPercent:-2},{scale:1.10,yPercent:2,ease:"none",scrollTrigger:{trigger:frame,start:"top bottom",end:"bottom top",scrub:.6}});
      });
    });
    return()=>media.revert();
  },{scope:root,dependencies:[pathname],revertOnUpdate:true});
  return <div ref={root}>{children}</div>;
}
