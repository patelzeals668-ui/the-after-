import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Photography from "@/components/ui/Photography";
export default function About(){return <section id="about" className="studio-manifesto"><div className="studio-shell">
 <div className="manifesto-grid"><span className="studio-index">01 / Our perspective</span><div><h2>Good technology starts with a good question.</h2><p>We bring product thinking, software engineering and technology consulting together. Understand the problem first. Make the important decisions visible. Build for what follows.</p><Link href="/about" className="studio-link">Meet THE AFTER <ArrowUpRight size={18}/></Link></div></div>
 <figure className="mt-14"><div className="editorial-visual-wide" data-photo-motion><Photography photo="collaboration" sizes="100vw"/></div><figcaption className="photo-caption">Illustrative collaboration photography, not a photograph of our team.</figcaption></figure>
 </div></section>}
