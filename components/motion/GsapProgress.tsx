"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP);

export default function GsapProgress() {
  const container = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        progress.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: container.current,
            start: "top 75%",
            end: "bottom 70%",
            scrub: true,
          },
        },
      );
    });
    return () => media.revert();
  }, { scope: container });

  return (
    <div ref={container} className="absolute left-[12.5%] right-[12.5%] top-8 hidden h-0.5 overflow-hidden lg:block" aria-hidden>
      <div ref={progress} className="h-full origin-left bg-brand-gradient" />
    </div>
  );
}
