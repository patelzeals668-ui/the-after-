import Link from "next/link";
import {ArrowUpRight} from "lucide-react";
import {navLinks} from "@/lib/data/company";
export default function Footer(){return <footer className="v7-footer"><div className="v7-footer-top"><span className="v7-section-label">END OF THIS CHAPTER / START OF THE NEXT</span><Link href="/contact">Make the next<br/><em>move.</em><ArrowUpRight aria-hidden/></Link></div><div className="v7-footer-bottom"><div><strong>THE AFTER</strong><p>Ideas today. A better tomorrow.</p></div><nav aria-label="Footer navigation">{navLinks.map((item,i)=><Link key={item.href} href={item.href}><span>0{i+1}</span>{item.label}<ArrowUpRight size={14}/></Link>)}</nav><span>© {new Date().getFullYear()} THE AFTER</span></div></footer>}
