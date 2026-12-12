import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { navLinks } from "@/lib/data/company";
export default function Footer(){return <footer className="studio-footer"><div className="studio-shell">
 <div className="studio-index">NEXT / A conversation</div><Link href="/contact" className="footer-title">What comes after?<ArrowUpRight aria-hidden/></Link>
 <div className="footer-line"><p>Ideas today.<br/>A better tomorrow.</p><nav aria-label="Footer navigation">{navLinks.map(item=><Link key={item.href} href={item.href}>{item.label}</Link>)}</nav><span>© {new Date().getFullYear()} THE AFTER</span></div>
 </div></footer>}
