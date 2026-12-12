import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Photography from "@/components/ui/Photography";
import { studyPhoto } from "@/lib/data/photography";
import { caseStudies } from "@/lib/data/case-studies";
export default function Portfolio(){return <section id="portfolio" className="studio-gallery"><div className="studio-shell studio-section">
 <div className="studio-section-heading"><span className="studio-index">04 / Selected concepts</span><h2>Experience the ideas.</h2><p>Explore interactive software prototypes and the engineering decisions behind them. These are fictional concept studies.</p></div>
 <div className="studio-work-grid">{caseStudies.map((study,i)=><article key={study.slug}><Link href={`/work/${study.slug}`} aria-label={`Explore ${study.title}`} className="studio-art-link" data-photo-motion><Photography photo={studyPhoto(study.slug)} sizes="(min-width: 768px) 50vw, 100vw" decorative/></Link><div className="studio-work-caption"><div><span className="studio-index">0{i+1} / {study.category}</span><h3>{study.title}</h3><p>{study.summary}</p><Link className="sandbox-link" href={`/work/${study.slug}`}>Explore interactive study <ArrowUpRight size={15}/></Link></div><Link aria-label={`Explore ${study.title}`} href={`/work/${study.slug}`} className="studio-round"><ArrowUpRight size={22}/></Link></div></article>)}</div>
 <Link href="/work" className="studio-link">All concept studies <ArrowUpRight size={18}/></Link>
 </div></section>}
