"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { experienceModes } from "@/lib/data/experience";
import SceneBoundary from "./SceneBoundary";
import type { EngineeringSceneProps } from "./EngineeringScene";

const Scene = dynamic(() => import("./EngineeringScene"), { ssr: false });

function StaticModel({ selected, exploded, view = 0 }: Pick<EngineeringSceneProps, "selected" | "exploded"> & { view?: number }) {
  return (
    <svg viewBox="0 0 460 440" className="h-full w-full" aria-hidden="true">
      <ellipse cx="230" cy="381" rx="158" ry="36" fill="#182b38" stroke="#4e6778" />
      {["it-consulting", "cloud-devops", "custom-software", "ai-automation", "web-mobile", "product-design"].map((id, i) => {
        const mode = experienceModes.find(item => item.id === id)!;
        const y = 298 - i * (exploded ? 48 : 22);
        const x = mode.id === selected ? 25 : 0;
        const color = mode.id === selected ? mode.color : "#465b6b";
        return <g key={mode.id} transform={`translate(${x} ${y})`}>
          <path d="M85 0 240 -45 375 0 220 50Z" fill={color} stroke="#a4c4d2" />
          <path d="M85 0 220 50 220 65 85 15Z" fill="#314450" />
          <path d="M220 50 375 0 375 15 220 65Z" fill="#243643" />
          <path d="M153 0 238 -24 305 0 220 25Z" fill="#172b39" opacity=".8" />
          <path d={view % 2 === 0 ? "M161 4 237 27" : "M280 3 205 26"} stroke="#bed1dc" strokeWidth="3" />
        </g>;
      })}
    </svg>
  );
}

export default function EngineeringViewer({ selected, exploded, view, supported, onSceneError }: Pick<EngineeringSceneProps, "selected" | "exploded" | "view"> & { supported: boolean; onSceneError: () => void }) {
  const reducedMotion = Boolean(useReducedMotion());
  const frame = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  useEffect(() => {
    if (!frame.current) return;
    if (typeof IntersectionObserver === "undefined") { setActive(true); return; }
    const observer = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), { rootMargin: "100px" });
    observer.observe(frame.current);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={frame} className="absolute inset-0" aria-hidden="true">
      {supported && !reducedMotion && active ? (
        <SceneBoundary label="System architecture" fallback={<StaticModel selected={selected} exploded={exploded} view={view} />} onError={onSceneError}>
          <Scene selected={selected} exploded={exploded} view={view} reducedMotion={false} active={active} />
        </SceneBoundary>
      ) : <StaticModel selected={selected} exploded={exploded} view={view} />}
    </div>
  );
}
