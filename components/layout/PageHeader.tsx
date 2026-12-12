import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Photography from "@/components/ui/Photography";
import type { PhotoKey } from "@/lib/data/photography";
export default function PageHeader({eyebrow,title,description,action,photo}:{eyebrow:string;title:string;description:string;action?:{label:string;href:string};photo?:PhotoKey}){
 return <header className={`editorial-header ${photo?"photo-page-header":""}`}>
  {photo&&<><div className="photo-page-header-media" data-photo-motion><Photography photo={photo} priority sizes="100vw" decorative/></div><div className="photo-page-header-shade" aria-hidden="true"/></>}
  <div className="studio-shell relative">
  <div className="editorial-top"><span className="studio-index">{eyebrow}</span><span>THE AFTER</span></div>
  <h1>{title}</h1>
  <div className="editorial-bottom"><p>{description}</p>{action&&<Link className="studio-link" href={action.href}>{action.label}<ArrowUpRight size={18}/></Link>}</div>
 </div></header>;
}
