import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
export default function PageHeader({eyebrow,title,description,action}:{eyebrow:string;title:string;description:string;action?:{label:string;href:string}}){
 return <header className="editorial-header"><div className="studio-shell">
  <div className="editorial-top"><span className="studio-index">{eyebrow}</span><span>THE AFTER / Field notes</span></div>
  <h1>{title}</h1>
  <div className="editorial-bottom"><p>{description}</p>{action&&<Link className="studio-link" href={action.href}>{action.label}<ArrowUpRight size={18}/></Link>}</div>
 </div></header>;
}
