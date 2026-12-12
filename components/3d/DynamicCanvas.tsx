"use client";

import dynamic from "next/dynamic";
import { useWebGLSupport } from "@/hooks/useWebGLSupport";
import SceneFallback from "./SceneFallback";
import SceneBoundary from "./SceneBoundary";

const HeroScene = dynamic(() => import("./HeroTechScene"), {
  ssr: false,
  loading: () => <SceneFallback label="Loading system visualization" />,
});

const ArchitectureScene = dynamic(() => import("./ServiceArchitecture3D"), {
  ssr: false,
  loading: () => <SceneFallback label="Loading service architecture" />,
});

export function DynamicHeroCanvas() {
  const { supported, checked } = useWebGLSupport();
  if (!checked) return <SceneFallback label="System visualization" />;
  if (!supported) return <SceneFallback label="System visualization (static view)" />;
  return <SceneBoundary label="System visualization"><HeroScene /></SceneBoundary>;
}

export function DynamicArchitectureCanvas({
  selected,
}: {
  selected: string;
}) {
  const { supported, checked } = useWebGLSupport();
  if (!checked) return <SceneFallback label="Service architecture" />;
  if (!supported) return <SceneFallback label="Service architecture (static view)" />;
  return <SceneBoundary label="Service architecture"><ArchitectureScene selected={selected} /></SceneBoundary>;
}
