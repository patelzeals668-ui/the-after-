import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/lib/data/services";
export default function Services(){return <section id="capabilities" className="studio-paper"><div className="studio-shell studio-section">
 <div className="studio-section-heading"><span className="studio-index">02 / What we do</span><h2>What we build.</h2><p>Start with the change you need, not the technology you think you need.</p></div>
 <div className="studio-service-list">{services.map((service,i)=><Link key={service.id} href={`/services?service=${service.slug}`} className="studio-service-row"><span className="studio-index">0{i+1}</span><h3>{service.title}</h3><p>{service.description}</p><ArrowUpRight size={24}/></Link>)}</div>
 </div></section>}
