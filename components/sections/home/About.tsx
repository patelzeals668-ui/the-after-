import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
export default function About(){return <section id="about" className="studio-manifesto"><div className="studio-shell manifesto-grid">
 <span className="studio-index">01 / Our perspective</span><div><h2>Good technology starts with a good question.</h2><p>We bring product thinking, software engineering and technology consulting together. Understand the problem first. Make the important decisions visible. Build for what follows.</p><Link href="/about" className="studio-link">Meet THE AFTER <ArrowUpRight size={18}/></Link></div>
 </div></section>}
