import Link from "next/link";
import {ArrowUpRight} from "lucide-react";
import Photography from "@/components/ui/Photography";
import {studyPhoto} from "@/lib/data/photography";
import {caseStudies} from "@/lib/data/case-studies";
export default function Portfolio(){return <section id="portfolio" className="project-exhibition">
 <header className="project-exhibition-head"><span className="studio-index">02 / Selected concepts</span><h2>Work in<br/><em>perspective.</em></h2><p>Explore functional software concept studies. No client engagements or deployed systems are represented.</p></header>
 {caseStudies.map((study,i)=><article key={study.slug} className="project-spread">
 <Link href={`/work/${study.slug}`} className="project-photo" data-photo-motion aria-label={`Explore ${study.title}`}><Photography photo={studyPhoto(study.slug)} sizes="(min-width:900px) 70vw,100vw" decorative/><span className="project-photo-index">0{i+1} / CONCEPT STUDY</span><span className="project-photo-enter">Enter study <ArrowUpRight size={24}/></span></Link>
 <div className="project-spread-copy"><span className="studio-index">{study.category}</span><h3>{study.title}</h3><p>{study.summary}</p><Link href={`/work/${study.slug}`} className="opening-link">Try interactive prototype <ArrowUpRight size={18}/></Link></div>
 </article>)}
 <div className="project-exhibition-end"><Link href="/work" className="opening-link">View full work index <ArrowUpRight size={20}/></Link></div></section>}
