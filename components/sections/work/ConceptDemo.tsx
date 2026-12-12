"use client";
import {useState} from "react";
import {ArrowUpRight,RotateCcw} from "lucide-react";
type Entry={name:string;detail:string};
type Demo={title:string;description:string;items:Entry[];action:string;pending:string;done:string};
const demos:Record<string,Demo>={
 "commerce-platform":{title:"Order fulfilment",description:"Select an example order and simulate dispatch.",items:[{name:"Order 1042",detail:"Two items · ₹2,400"},{name:"Order 1043",detail:"One item · ₹1,250"},{name:"Order 1044",detail:"Three items · ₹3,600"}],action:"Dispatch order",pending:"Awaiting fulfilment",done:"Dispatched"},
 "operations-workbench":{title:"Operations workbench",description:"Open an example task and simulate completion.",items:[{name:"Supplier request",detail:"Procurement · Review information"},{name:"Stock reconciliation",detail:"Inventory · Check stock count"},{name:"Access request",detail:"IT operations · Review permissions"}],action:"Complete task",pending:"Open",done:"Complete"},
 "document-workflow":{title:"Human review queue",description:"Inspect fictional extracted fields and simulate human approval.",items:[{name:"Invoice A",detail:"Demo Supplies · ₹12,400"},{name:"Invoice B",detail:"Example Traders · ₹8,750"},{name:"Invoice C",detail:"Test Logistics · ₹2,100"}],action:"Approve reviewed fields",pending:"Needs review",done:"Approved"},
 "connected-operations":{title:"Equipment event desk",description:"Review simulated equipment events. No machinery is connected or controlled.",items:[{name:"Line 01 / temperature warning",detail:"72 °C · Simulated value"},{name:"Line 02 / communication notice",detail:"Sample connection event"},{name:"Line 03 / maintenance reminder",detail:"Sample scheduled maintenance"}],action:"Acknowledge event",pending:"Unreviewed",done:"Acknowledged"}
};
export default function ConceptDemo({slug}:{slug:string}){const demo=demos[slug];return demo?<Sandbox key={slug} demo={demo}/>:null}
function Sandbox({demo}:{demo:Demo}){
 const [done,setDone]=useState<number[]>([]);const [selected,setSelected]=useState(0);const [filter,setFilter]=useState("All");const [notice,setNotice]=useState("");
 const visible=demo.items.map((item,i)=>({item,i})).filter(({i})=>filter==="All"||(filter===demo.done?done.includes(i):!done.includes(i)));
 const current=visible.find(({i})=>i===selected)??visible[0];
 return <section className="concept-sandbox" aria-label={demo.title+" interactive concept"}>
 <div className="sandbox-intro"><span className="studio-index">Interactive study / Sandbox</span><h2>Experience the workflow.</h2><p>{demo.description} All records are fictional. Changes remain in this demo only.</p></div>
 <div className="sandbox-window"><header className="sandbox-header"><div><span className="studio-index">THE AFTER / Prototype</span><h3>{demo.title}</h3></div><button type="button" onClick={()=>{setDone([]);setSelected(0);setFilter("All");setNotice("Demo reset.")}}><RotateCcw size={16}/> Reset</button></header>
 <div className="sandbox-metrics"><div>Total<strong>{demo.items.length}</strong></div><div>{demo.done}<strong>{done.length}</strong></div><div>{demo.pending}<strong>{demo.items.length-done.length}</strong></div></div>
 <div className="sandbox-body"><div><div className="sandbox-filters" role="group" aria-label="Filter records">{["All",demo.pending,demo.done].map(f=><button type="button" key={f} aria-pressed={f===filter} onClick={()=>setFilter(f)}>{f}</button>)}</div>{visible.map(({item,i})=><button type="button" className="sandbox-record" key={item.name} aria-pressed={current?.i===i} onClick={()=>setSelected(i)}><span>{item.name}<small>{done.includes(i)?demo.done:demo.pending}</small></span><ArrowUpRight size={16}/></button>)}{!visible.length&&<p>No records in this view.</p>}</div>
 <div className="sandbox-detail">{current?<><span className="studio-index">Record / 0{current.i+1}</span><h4>{current.item.name}</h4><p>{current.item.detail}</p><p className="sandbox-state">{done.includes(current.i)?demo.done:demo.pending}</p><button className="sandbox-action" type="button" disabled={done.includes(current.i)} onClick={()=>{setDone(old=>old.includes(current.i)?old:[...old,current.i]);setNotice(current.item.name+" — "+demo.done)}}>{done.includes(current.i)?demo.done:demo.action}<ArrowUpRight size={16}/></button></>:<p>Choose another filter.</p>}<p className="sandbox-notice" aria-live="polite">{notice}</p></div></div></div>
 </section>
}
