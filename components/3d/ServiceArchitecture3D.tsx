"use client";

import { Canvas } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { architectureLayers } from "@/lib/data/architecture";

function LayerStack({ selected, reducedMotion }: { selected: string; reducedMotion: boolean }) {
  return (
    <group rotation={[0.12, -0.28, 0]}>
      {architectureLayers.map((layer, index) => {
        const active = selected === layer.id;
        return (
          <Float key={layer.id} speed={reducedMotion ? 0 : 0.4} floatIntensity={0.04} rotationIntensity={0}>
            <group position={[0, (2 - index) * 0.74, 0]}>
              <mesh>
                <boxGeometry args={[2.8, 0.48, 1.4]} />
                <meshStandardMaterial color={layer.color} transparent opacity={active ? 0.76 : 0.4} metalness={0.4} roughness={0.34} />
              </mesh>
              <mesh>
                <boxGeometry args={[2.86, 0.52, 1.46]} />
                <meshBasicMaterial color={layer.color} wireframe transparent opacity={active ? 0.7 : 0.24} />
              </mesh>
            </group>
          </Float>
        );
      })}
    </group>
  );
}

export default function ServiceArchitecture3D({
  selected,
}: { selected: string }) {
  const reducedMotion = useReducedMotion();
  return (
    <div className="min-h-[22rem] overflow-hidden rounded-2xl border border-white/10 bg-[#0b1428]">
      <Canvas camera={{ position: [4, 3, 7], fov: 45 }} dpr={[1, 1.5]} frameloop={reducedMotion ? "demand" : "always"}>
        <ambientLight intensity={1} />
        <pointLight position={[2, 5, 4]} intensity={1.5} color="#00c2ff" />
        <LayerStack selected={selected} reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}
