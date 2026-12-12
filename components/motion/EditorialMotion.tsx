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
      root.current?.querySelectorAll<HTMLElement>("[data-photo-motion], .editorial-visual, .photo-process-media, .studio-art-link").forEach(frame=>{
        const img=frame.querySelector("img");
        if(!img)return;
        gsap.fromTo(img,{scale:1.10,yPercent:-2},{scale:1.10,yPercent:2,ease:"none",scrollTrigger:{trigger:frame,start:"top bottom",end:"bottom top",scrub:.6}});
      });
      root.current?.querySelectorAll<HTMLElement>(".studio-section-heading h2, .editorial-split h2, .studio-manifesto h2, .studio-cta h2").forEach(heading=>{
        if(heading.getBoundingClientRect().top < window.innerHeight * .9)return;
        gsap.fromTo(heading,{y:22},{y:0,duration:.75,ease:"power3.out",scrollTrigger:{trigger:heading,start:"top 92%",once:true}});
      });
    });
    return()=>media.revert();
  },{scope:root,dependencies:[pathname],revertOnUpdate:true});
  return <div ref={root}>{children}</div>;
}
