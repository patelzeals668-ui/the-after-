import Link from "next/link";
import {ArrowUpRight} from "lucide-react";
import Photography from "@/components/ui/Photography";
import type {PhotoKey} from "@/lib/data/photography";
export default function PageHeader({eyebrow,title,description,action,photo}:{eyebrow:string;title:string;description:string;action?:{label:string;href:string};photo?:PhotoKey}){
 return <header className={`chapter-header ${photo?"chapter-with-photo":""}`}>
 <div className="chapter-meta"><span>{eyebrow}</span><span>THE AFTER / INDEX</span></div>
 <div className="chapter-copy"><h1>{title}</h1><div><p>{description}</p>{action&&<Link className="opening-link" href={action.href}>{action.label}<ArrowUpRight size={18}/></Link>}</div></div>
 {photo&&<figure className="chapter-image" data-photo-motion><Photography photo={photo} priority sizes="100vw" decorative/><figcaption>CONTEXT PHOTOGRAPHY / THE AFTER</figcaption></figure>}
 </header>
}
