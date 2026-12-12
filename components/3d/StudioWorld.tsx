"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import { useEffect, useRef } from "react";
import { MathUtils, type Group } from "three";

const ivory = "#d7cbb8";
const charcoal = "#34362e";
const bronze = "#8d6850";
const olive = "#858c71";

function Block({ position, size, color = ivory }: { position: [number,number,number]; size: [number,number,number]; color?: string }) {
  return <RoundedBox position={position} args={size} radius={Math.min(...size)*.18} smoothness={3} castShadow receiveShadow>
    <meshStandardMaterial color={color} roughness={.56} metalness={.16} />
  </RoundedBox>;
}

function Screen({ position }: { position: [number,number,number] }) {
  return <group position={position}>
    <Block position={[0,0,0]} size={[2.15,1.36,.14]} color={charcoal} />
    <Block position={[0,0,.08]} size={[1.99,1.2,.035]} color="#ece5d5" />
    <Block position={[-.65,0,.105]} size={[.49,1.02,.018]} color="#c3b8a2" />
    <Block position={[.24,.34,.11]} size={[1.04,.12,.018]} color={charcoal} />
    {[0,-.22,-.44].map((y,i)=><Block key={y} position={[.27,y,.11]} size={[1.02,.14,.018]} color={i===1?olive:"#d3b59a"} />)}
    <Block position={[0,-.85,0]} size={[.12,.36,.17]} color={bronze}/>
    <Block position={[0,-1.04,.06]} size={[.85,.1,.48]} color={bronze}/>
  </group>;
}
function Device({ position }: { position: [number,number,number] }) {
  return <group position={position} rotation={[0,-.18,0]}>
    <Block position={[0,0,0]} size={[.67,1.3,.12]} color={charcoal}/>
    <Block position={[0,0,.067]} size={[.56,1.17,.02]} color="#eee4d4"/>
    <Block position={[0,.28,.083]} size={[.39,.38,.01]} color={bronze}/>
    {[0,-.2,-.4].map(y=><Block key={y} position={[0,y,.083]} size={[.39,.07,.012]} color={olive}/>)}
  </group>;
}
function Server({ position }: { position: [number,number,number] }) {
  return <group position={position}>
    {[0,.35,.7,1.05].map((y,i)=><group key={y}>
      <Block position={[0,y,0]} size={[1.3,.28,.88]} color={i%2?bronze:charcoal}/>
      {[-.42,-.25,-.08,.09].map(x=><Block key={x} position={[x,y,.448]} size={[.095,.06,.015]} color="#b6bca4"/>)}
    </group>)}
  </group>;
}
function Sculpture({ progress }: { progress:number }) {
  const model = useRef<Group>(null);
  const invalidate = useThree(s=>s.invalidate);
  useEffect(()=>{invalidate();},[progress,invalidate]);
  useFrame((state,delta)=>{
    const dt=Math.min(.05,Math.max(.016,delta));
    const angle=.25-progress*1.12;
    if(model.current) model.current.rotation.y=MathUtils.damp(model.current.rotation.y,angle,5,dt);
    const targetX=6.8-progress*3.2;
    const targetY=4.1+Math.sin(progress*Math.PI)*1.2;
    const targetZ=7.2+progress*1.1;
    const c=state.camera;
    c.position.x=MathUtils.damp(c.position.x,targetX,5,dt);
    c.position.y=MathUtils.damp(c.position.y,targetY,5,dt);
    c.position.z=MathUtils.damp(c.position.z,targetZ,5,dt);
    c.lookAt(0,.25,0);
    if(Math.abs(c.position.x-targetX)+Math.abs(c.position.y-targetY)+Math.abs(c.position.z-targetZ)+Math.abs((model.current?.rotation.y??angle)-angle)>.006) invalidate();
  });
  return <group ref={model}>
    <Block position={[0,-1.3,0]} size={[5.9,.27,4.4]} color="#bbb29c" />
    <Block position={[-1.1,-.63,-.7]} size={[2.75,.99,1.72]} color="#aca98d" />
    <Screen position={[-1.1,.92,-.72]}/>
    <Block position={[1.47,-.76,.83]} size={[1.4,.73,1.58]} color="#c1a88b" />
    <Device position={[1.47,.28,.83]}/>
    <Block position={[1.4,-.9,-1.12]} size={[1.8,.45,1.5]} color="#a9a38c" />
    <Server position={[1.4,-.45,-1.12]}/>
    <Block position={[-1.2,-.95,1.21]} size={[2.1,.43,1.15]} color="#c8beaa" />
    {[-.7,0,.7].map((x,i)=><group key={x}>
      <Block position={[x-1.2,-.55,1.21]} size={[.49,.31,.49]} color={i===1?bronze:olive}/>
    </group>)}
  </group>;
}
export default function StudioWorld({progress}:{progress:number}) {
  return <Canvas shadows dpr={[1,1.5]} frameloop="demand" camera={{position:[6.8,4.1,7.2],fov:43}} gl={{antialias:true,alpha:true,powerPreference:"low-power"}} style={{width:"100%",height:"100%"}}>
    <ambientLight intensity={1.5}/>
    <directionalLight position={[-3,7,5]} intensity={3.2} color="#fff1dd" castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} shadow-camera-left={-5} shadow-camera-right={5} shadow-camera-top={5} shadow-camera-bottom={-5}/>
    <directionalLight position={[4,3,-4]} intensity={1.6} color="#e6edcf"/>
    <mesh rotation={[-Math.PI/2,0,0]} position={[0,-1.45,0]} receiveShadow><planeGeometry args={[200,200]}/><shadowMaterial transparent opacity={.22}/></mesh>
    <Sculpture progress={progress}/>
  </Canvas>;
}
