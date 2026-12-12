import Photography from "@/components/ui/Photography";
import { processSteps } from "@/lib/data/company";
import type { PhotoKey } from "@/lib/data/photography";
const photos: PhotoKey[] = ["collaboration","workplace","engineers","infrastructure"];
const deliverables=["Shared goals and acceptance criteria","System boundaries and delivery plan","Working increments and review evidence","Release preparation and handover"];
export default function Process(){return <section id="process" className="studio-paper"><div className="studio-shell studio-section">
 <div className="studio-section-heading"><span className="studio-index">03 / The process</span><h2>From conversation to delivery.</h2><p>Understand what happens next, what gets delivered, and where your team takes part.</p></div>
 <ol className="photo-process">{processSteps.map((step,i)=><li key={step.title}><div className="photo-process-media" data-photo-motion><Photography photo={photos[i]} sizes="(min-width: 768px) 48vw, 100vw"/></div><div className="photo-process-copy"><span className="studio-index">0{i+1} / Project journey</span><h3>{step.title}</h3><p>{step.text}</p><p className="photo-deliverable">Deliverable: {deliverables[i]}</p></div></li>)}</ol>
 <p className="photo-caption">Photographs illustrate the working context; no actual client engagement is depicted.</p>
 </div></section>}
