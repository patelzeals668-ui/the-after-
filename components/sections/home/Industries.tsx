import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { industries } from "@/lib/data/industries";
export default function Industries(){return <section id="industries" className="studio-paper"><div className="studio-shell studio-section">
 <div className="studio-section-heading"><span className="studio-index">05 / Context</span><h2>Different worlds.<br/>Shared challenges.</h2><p>Explore the operating environments that shape a useful system.</p></div>
 <div className="studio-industry-list">{industries.map((industry,i)=><Link href={`/industries#${industry.slug}`} key={industry.slug}><span className="studio-index">{String(i+1).padStart(2,"0")}</span><h3>{industry.name}</h3><ArrowUpRight size={20}/></Link>)}</div>
 </div></section>}
