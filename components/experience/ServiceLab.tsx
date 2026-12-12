"use client";
import {useState} from "react";
import Link from "next/link";
import {ArrowRight,ArrowUpRight,Check,RotateCcw} from "lucide-react";
type Scenario={title:string;description:string;steps:string[];result:string;labels:string[]};
const scenarios:Record<string,Scenario>={
 "custom-software":{title:"Map an internal workflow",description:"Imagine a request moving through a business application. Choose the stages that need to be connected.",steps:["Request intake","Permission check","Approval","Record update"],result:"An application flow with explicit state changes and ownership.",labels:["Interface","Authorization","Workflow","Persistence"]},
 "web-mobile":{title:"Design a customer journey",description:"Build the path a customer takes from discovery to completion.",steps:["Discover","Compare","Complete task","Confirmation"],result:"A responsive experience with clear actions and feedback.",labels:["Navigation","Interaction","Task flow","Feedback"]},
 "cloud-devops":{title:"Plan a release pipeline",description:"Select the checks a release should pass before it becomes available.",steps:["Build artifact","Run tests","Deploy to staging","Verify health"],result:"A proposed delivery pipeline with validation checkpoints.",labels:["Build","Validation","Deployment","Observability"]},
 "ai-automation":{title:"Define human-reviewed automation",description:"Connect the stages of a fictional document-processing workflow.",steps:["Receive document","Extract fields","Review exceptions","Approve record"],result:"An automation plan with human oversight before acceptance.",labels:["Input","Extraction","Human review","Output"]},
 "product-design":{title:"Shape a product concept",description:"Select the research and design activities that should shape the first iteration.",steps:["Interview users","Map tasks","Prototype","Test usability"],result:"A plan for evaluating the product concept before implementation.",labels:["Research","Journey","Prototype","Evaluation"]},
 "it-consulting":{title:"Assess a system",description:"Choose the areas to investigate before recommending a modernization plan.",steps:["Current architecture","Integration risk","Operational needs","Prioritized options"],result:"A scoped assessment, not an automatic architecture recommendation.",labels:["Inventory","Risk","Operations","Decision"]}
};
export default function ServiceLab({serviceId,serviceSlug}:{serviceId:string;serviceSlug:string}){
 const scenario=scenarios[serviceId];if(!scenario)return null;return <Lab key={serviceId} s={scenario} slug={serviceSlug}/>
}
function Lab({s,slug}:{s:Scenario;slug:string}){
 const [chosen,setChosen]=useState<number[]>([]);const [review,setReview]=useState(false);
 function toggle(i:number){setReview(false);setChosen(a=>a.includes(i)?a.filter(x=>x!==i):[...a,i])}
 return <section className="v7-lab" aria-label={s.title}><header><span className="v7-section-label">CAPABILITY LAB / INTERACTIVE CONCEPT</span><h3>{s.title}</h3><p>{s.description}</p></header><div className="v7-lab-flow" role="group" aria-label="Select workflow stages">{s.steps.map((step,i)=><button key={step} type="button" aria-pressed={chosen.includes(i)} onClick={()=>toggle(i)}><span>0{i+1} / {s.labels[i]}</span><strong>{step}</strong>{chosen.includes(i)?<Check size={22}/>:<ArrowRight size={22}/>}</button>)}</div><div className="v7-lab-bar"><span>{chosen.length} of {s.steps.length} stages selected</span><button type="button" onClick={()=>{setChosen([]);setReview(false)}}><RotateCcw size={16}/> Reset</button><button type="button" disabled={!chosen.length} onClick={()=>setReview(true)}>Review flow <ArrowUpRight size={17}/></button></div>{review&&<div className="v7-lab-result" aria-live="polite"><strong>{s.result}</strong><p>Selected: {s.steps.filter((_,i)=>chosen.includes(i)).join(" → ")}. This is an illustrative planning exercise, not a deployed system.</p><Link className="v7-text-link" href={"/contact?service="+slug}>Discuss a real workflow <ArrowUpRight size={18}/></Link></div>}</section>
}
