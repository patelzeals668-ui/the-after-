"use client";
import {useEffect,useRef,Suspense} from "react";
import type {ComponentRef} from "react";
import {Canvas,useThree} from "@react-three/fiber";
import {OrbitControls,RoundedBox,Center,useGLTF} from "@react-three/drei";
import {MathUtils} from "three";
type Finish="graphite"|"silver"|"bronze";
export type DeviceProps={finish:Finish;view:"front"|"side"|"rear"|"angle";zoom:number};
const colors:Record<Finish,string>={graphite:"#3b4144",silver:"#b1b7ba",bronze:"#96826a"};
function Imported({url}:{url:string}){const gltf=useGLTF(url);return <Center><primitive object={gltf.scene}/></Center>}
function Device({finish}:{finish:Finish}){
 const color=colors[finish];
 return <group>
 <RoundedBox args={[3.4,1.15,2.25]} radius={.075} smoothness={5}><meshStandardMaterial color={color} metalness={.72} roughness={.32}/></RoundedBox>
 <RoundedBox args={[3.44,.10,2.29]} radius={.035} position={[0,.59,0]}><meshStandardMaterial color={color} metalness={.72} roughness={.26}/></RoundedBox>
 <RoundedBox args={[3.31,.92,.055]} radius={.02} position={[0,0,1.14]}><meshStandardMaterial color="#171b1c" metalness={.32} roughness={.42}/></RoundedBox>
 {Array.from({length:16},(_,i)=>(i-7.5)*.165).map(x=><mesh key={x} position={[x,.23,1.18]}><boxGeometry args={[.085,.13,.035]}/><meshStandardMaterial color="#090b0b" roughness={.9}/></mesh>)}
 {[-1.05,-.51,.03,.57].map(x=><group key={x} position={[x,-.13,1.183]}><RoundedBox args={[.39,.27,.045]} radius={.025}><meshStandardMaterial color="#a8ada9" metalness={.8} roughness={.28}/></RoundedBox><mesh position={[0,0,.029]}><boxGeometry args={[.30,.18,.026]}/><meshStandardMaterial color="#111516"/></mesh><mesh position={[0,-.065,.045]}><boxGeometry args={[.23,.025,.02]}/><meshStandardMaterial color="#a8a191" metalness={.75}/></mesh></group>)}
 <mesh position={[1.18,-.13,1.19]}><cylinderGeometry args={[.09,.09,.05,32]}/><meshStandardMaterial color="#a7ada8" metalness={.8}/></mesh>
 <mesh position={[1.40,.24,1.19]}><sphereGeometry args={[.034,16,12]}/><meshStandardMaterial color="#b6efbd" emissive="#6aad71" emissiveIntensity={.55}/></mesh>
 {[-1,1].map(side=><group key={side}>{Array.from({length:9},(_,i)=>(i-4)*.20).map(z=><mesh key={z} position={[side*1.708,.1,z]}><boxGeometry args={[.025,.45,.095]}/><meshStandardMaterial color="#181c1d" roughness={.75}/></mesh>)}</group>)}
 <RoundedBox args={[3.26,.94,.045]} radius={.025} position={[0,0,-1.14]}><meshStandardMaterial color="#202526" roughness={.55}/></RoundedBox>
 {[-1.15,-.38,.38,1.15].map(x=><mesh key={x} position={[x,0,-1.18]} rotation={[Math.PI/2,0,0]}><cylinderGeometry args={[.19,.19,.055,24]}/><meshStandardMaterial color="#111515" metalness={.2} roughness={.7}/></mesh>)}
 {[-1.23,1.23].flatMap(x=>[-.76,.76].map(z=><RoundedBox key={x+":"+z} args={[.45,.09,.40]} radius={.035} position={[x,-.62,z]}><meshStandardMaterial color="#151818" roughness={.9}/></RoundedBox>))}
 </group>
}
function CameraControls({view,zoom}:Pick<DeviceProps,"view"|"zoom">){
 const controls=useRef<ComponentRef<typeof OrbitControls>>(null);
 const {camera,invalidate}=useThree();
 useEffect(()=>{const angle={front:0,side:Math.PI/2,rear:Math.PI,angle:Math.PI/4}[view];const r=7.4/zoom;camera.position.set(Math.sin(angle)*r,2.8/zoom,Math.cos(angle)*r);camera.lookAt(0,0,0);controls.current?.target.set(0,0,0);controls.current?.update();invalidate()},[camera,view,zoom,invalidate]);
 return <OrbitControls ref={controls} enablePan={false} enableDamping={false} minDistance={3.8} maxDistance={11} minPolarAngle={MathUtils.degToRad(25)} maxPolarAngle={MathUtils.degToRad(100)}/>
}
export default function DeviceScene(props:DeviceProps){
 const url=process.env.NEXT_PUBLIC_EXPERIENCE_MODEL;
 return <Canvas frameloop="demand" dpr={[1,1.5]} camera={{position:[5,3,6],fov:36}} gl={{antialias:true,powerPreference:"low-power"}} shadows>
 <color attach="background" args={["#e5e5df"]}/><hemisphereLight args={["#ffffff","#7a7972",2.3]}/><directionalLight position={[4,7,6]} intensity={3.1} castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024}/><directionalLight position={[-5,3,-4]} intensity={2.5}/><directionalLight position={[0,2,-5]} intensity={1.4}/>
 <Suspense fallback={null}>{url?<Imported url={url}/>:<Device finish={props.finish}/>}</Suspense><mesh rotation={[-Math.PI/2,0,0]} position={[0,-.69,0]} receiveShadow><planeGeometry args={[200,200]}/><meshStandardMaterial color="#deded7" roughness={.85}/></mesh><CameraControls view={props.view} zoom={props.zoom}/>
 </Canvas>
}
