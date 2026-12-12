import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ConceptArt from "@/components/ui/ConceptArt";
import { artFor } from "@/lib/data/editorial";
import { caseStudies } from "@/lib/data/case-studies";
export default function Portfolio(){return <section id="portfolio" className="studio-gallery"><div className="studio-shell studio-section">
 <div className="studio-section-heading"><span className="studio-index">04 / Selected concepts</span><h2>Ideas in use.</h2><p>Original illustrative studies, not client engagements or deployed systems.</p></div>
 <div className="studio-work-grid">{caseStudies.map((study,i)=><article key={study.slug}><Link href={`/work/${study.slug}`} className="studio-art-link" data-editorial-art><ConceptArt kind={artFor(study.slug)}/></Link><div className="studio-work-caption"><div><span className="studio-index">0{i+1} / {study.category}</span><h3>{study.title}</h3><p>{study.summary}</p></div><Link aria-label={`Explore ${study.title}`} href={`/work/${study.slug}`} className="studio-round"><ArrowUpRight size={22}/></Link></div></article>)}</div>
 <Link href="/work" className="studio-link">All concept studies <ArrowUpRight size={18}/></Link>
 </div></section>}
