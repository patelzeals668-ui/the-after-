"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Line } from "@react-three/drei";
import { useRef } from "react";
import type { Group } from "three";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const nodes: [number, number, number][] = [
  [-1.6, 0.9, 0], [-1.15, -1.05, 0.4], [1.5, 0.95, -0.2],
  [1.3, -0.9, 0.35], [0, 1.65, -0.35], [0.1, -1.7, -0.3],
];

function NetworkCore({ reducedMotion }: { reducedMotion: boolean }) {
  const group = useRef<Group>(null);

  useFrame(({ pointer }, delta) => {
    if (!group.current || reducedMotion) return;
    group.current.rotation.y += (pointer.x * 0.25 - group.current.rotation.y) * Math.min(delta * 2, 1);
    group.current.rotation.x += (-pointer.y * 0.14 - group.current.rotation.x) * Math.min(delta * 2, 1);
    group.current.rotation.z += delta * 0.05;
  });

  return (
    <group ref={group}>
      <mesh>
        <icosahedronGeometry args={[0.72, 1]} />
        <meshStandardMaterial color="#2563eb" emissive="#00c2ff" emissiveIntensity={0.25} metalness={0.62} roughness={0.24} />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[0.86, 1]} />
        <meshBasicMaterial color="#00c2ff" wireframe transparent opacity={0.5} />
      </mesh>
      <mesh rotation={[0.8, 0.2, 0.3]}>
        <torusGeometry args={[1.28, 0.012, 8, 100]} />
        <meshBasicMaterial color="#8b5cf6" transparent opacity={0.72} />
      </mesh>
      <mesh rotation={[1.4, 0.8, 0]}>
        <torusGeometry args={[1.55, 0.008, 8, 100]} />
        <meshBasicMaterial color="#00c2ff" transparent opacity={0.58} />
      </mesh>
      {nodes.map((position, index) => (
        <group key={position.join(",")}>
          <Line points={[[0, 0, 0], position]} color="#00c2ff" transparent opacity={0.34} lineWidth={1} />
          <Float speed={reducedMotion ? 0 : 0.6 + index * 0.08} rotationIntensity={0.1} floatIntensity={0.12}>
            <mesh position={position}>
              <sphereGeometry args={[0.07, 12, 12]} />
              <meshStandardMaterial color={index % 2 ? "#8b5cf6" : "#00c2ff"} emissive={index % 2 ? "#8b5cf6" : "#00c2ff"} emissiveIntensity={0.65} />
            </mesh>
          </Float>
        </group>
      ))}
    </group>
  );
}

export default function HeroTechScene() {
  const reducedMotion = useReducedMotion();
  return (
    <div className="relative min-h-[22rem] overflow-hidden rounded-2xl border border-white/10 bg-[#0b1428] sm:min-h-[28rem]" role="img" aria-label="Interactive 3D visualization of interconnected software systems">
      <div className="absolute inset-0 grid-pattern opacity-30" aria-hidden />
      <Canvas camera={{ position: [0, 0, 5], fov: 42 }} dpr={[1, 1.5]} frameloop={reducedMotion ? "demand" : "always"}>
        <ambientLight intensity={0.75} />
        <pointLight position={[3, 3, 4]} intensity={1.6} color="#00c2ff" />
        <pointLight position={[-3, -2, 2]} intensity={0.8} color="#8b5cf6" />
        <NetworkCore reducedMotion={reducedMotion} />
      </Canvas>
      <p className="pointer-events-none absolute bottom-5 left-5 text-xs uppercase tracking-[0.18em] text-slate-400">Connected systems / shared purpose</p>
    </div>
  );
}
