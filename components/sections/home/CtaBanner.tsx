import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
export default function CtaBanner(){return <section className="studio-cta"><div className="studio-shell"><span className="studio-index">06 / Your next move</span><h2>Bring us the problem.</h2><p>Tell us what you want to change. We can explore the right next step together.</p><Link href="/contact" className="studio-link">Start a project <ArrowUpRight size={20}/></Link></div></section>}
