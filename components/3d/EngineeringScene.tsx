"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { RoundedBox, Edges } from "@react-three/drei";
import { useEffect, useRef } from "react";
import { MathUtils, type Group } from "three";
import { experienceModes } from "@/lib/data/experience";

export type EngineeringSceneProps = { selected: string; exploded: boolean; view: number; reducedMotion: boolean; active: boolean };

const layers = [
  "it-consulting", "cloud-devops", "custom-software", "ai-automation", "web-mobile", "product-design",
];

function LayerDetail({ index, color }: { index: number; color: string }) {
  const material = <meshStandardMaterial color={color} metalness={0.45} roughness={0.35} />;
  if (index === 0) return (
    <group>
      {[-0.9, 0, 0.9].map(x => <mesh key={x} position={[x, 0.16, 0]}><boxGeometry args={[0.64, 0.1, 1.2]} />{material}</mesh>)}
    </group>
  );
  if (index === 1) return (
    <group>
      {[-0.72, 0, 0.72].map(x => <group key={x} position={[x, 0.16, 0]}>
        <mesh><boxGeometry args={[0.58, 0.16, 1.22]} />{material}</mesh>
        {[0.35, 0.13, -0.09, -0.31].map(z => <mesh key={z} position={[0, 0.09, z]}><boxGeometry args={[0.4, 0.015, 0.065]} /><meshStandardMaterial color="#142432" /></mesh>)}
      </group>)}
    </group>
  );
  if (index === 2 || index === 3) return (
    <group>
      <mesh position={[0, 0.17, 0]}><boxGeometry args={[0.94, 0.18, 0.8]} />{material}</mesh>
      {Array.from({ length: 7 }, (_, i) => (i - 3) * 0.14).map(x => <group key={x}>
        <mesh position={[x, 0.11, 0.58]}><boxGeometry args={[0.035, 0.025, 0.32]} /><meshStandardMaterial color="#a4c1d2" /></mesh>
        <mesh position={[x, 0.11, -0.58]}><boxGeometry args={[0.035, 0.025, 0.32]} /><meshStandardMaterial color="#a4c1d2" /></mesh>
      </group>)}
      {[-1.05, 1.05].map(x => <mesh key={x} position={[x, 0.13, 0]}><boxGeometry args={[0.35, 0.12, 0.85]} />{material}</mesh>)}
    </group>
  );
  return (
    <group>
      <mesh position={[0, 0.13, 0]}><boxGeometry args={[2.25, 0.065, 1.25]} /><meshStandardMaterial color="#152532" metalness={0.2} roughness={0.5} /></mesh>
      <mesh position={[-0.74, 0.18, 0]}><boxGeometry args={[0.52, 0.025, 1.05]} />{material}</mesh>
      {[0.36, 0.03, -0.3].map(z => <mesh key={z} position={[0.38, 0.18, z]}><boxGeometry args={[1.15, 0.025, 0.22]} />{material}</mesh>)}
    </group>
  );
}

function SystemModel({ selected, exploded, view, reducedMotion }: EngineeringSceneProps) {
  const root = useRef<Group>(null);
  const layerRefs = useRef<(Group | null)[]>([]);
  const angle = view * Math.PI / 2;
  const targetY = (i: number) => -1.55 + i * (exploded ? 0.59 : 0.32);
  const invalidate = useThree(state => state.invalidate);
  useEffect(() => { invalidate(); }, [selected, exploded, view, reducedMotion, invalidate]);
  // Render only while a requested transition is settling.
  useFrame((_, delta) => {
    if (reducedMotion) return;
    let moving = false;
    const dt = Math.max(0.016, Math.min(delta, 0.05));
    function settle(value: number, target: number, speed: number) {
      if (Math.abs(value - target) < 0.002) return target;
      moving = true;
      return MathUtils.damp(value, target, speed, dt);
    }
    if (root.current) root.current.rotation.y = settle(root.current.rotation.y, angle, 5);
    layerRefs.current.forEach((layer, i) => {
      if (!layer) return;
      layer.position.y = settle(layer.position.y, targetY(i), 6);
      layer.position.x = settle(layer.position.x, selected === layers[i] ? 0.38 : 0, 6);
    });
    if (moving) invalidate();
  });
  return (
    <group ref={root} rotation={[0, reducedMotion ? angle : 0, 0]}>
      {layers.map((id, i) => {
        const mode = experienceModes.find(item => item.id === id)!;
        const chosen = id === selected;
        return (
          <group key={id} ref={node => { layerRefs.current[i] = node; }}
            position={[reducedMotion && chosen ? 0.38 : 0, reducedMotion ? targetY(i) : -1.55 + i * 0.59, 0]}>
            <RoundedBox args={[2.85, 0.17, 1.85]} radius={0.075} smoothness={3}>
              <meshStandardMaterial color={chosen ? mode.color : "#314456"} roughness={0.38} metalness={0.66}
                emissive={chosen ? mode.color : "#000000"} emissiveIntensity={chosen ? 0.12 : 0} />
              <Edges color={chosen ? "#e9f9ff" : "#667e90"} threshold={20} />
            </RoundedBox>
            <LayerDetail index={i} color={chosen ? mode.color : "#7790a2"} />
            <mesh position={[1.25, 0, 0.94]}><boxGeometry args={[0.1, 0.035, 0.025]} /><meshBasicMaterial color={chosen ? "#e6faff" : "#5e7988"} /></mesh>
          </group>
        );
      })}
      <mesh position={[0, -1.99, 0]}><cylinderGeometry args={[2.13, 2.2, 0.12, 64]} /><meshStandardMaterial color="#15232e" metalness={0.35} roughness={0.55} /></mesh>
      <mesh position={[0, -1.92, 0]} rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[1.98, 2.0, 64]} /><meshBasicMaterial color="#8aaebf" /></mesh>
    </group>
  );
}

export default function EngineeringScene(props: EngineeringSceneProps) {
  return (
    <Canvas camera={{ position: [5.1, 3.2, 6.8], fov: 39 }} dpr={[1, 1.5]}
      frameloop="demand"
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      style={{ width: "100%", height: "100%" }}>
      <ambientLight intensity={0.85} />
      <directionalLight position={[4, 7, 5]} intensity={3.1} color="#e4f2ff" />
      <directionalLight position={[-5, 1, -4]} intensity={2.1} color="#93bded" />
      <pointLight position={[0, -2, 3]} intensity={14} color="#4d8aad" />
      <SystemModel {...props} />
    </Canvas>
  );
}
