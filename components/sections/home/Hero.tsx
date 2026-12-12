import Link from "next/link";
import {ArrowDown,ArrowUpRight} from "lucide-react";
import Photography from "@/components/ui/Photography";
export default function Hero(){return <section id="home" className="opening-scene">
 <div className="opening-meta"><span>INDEPENDENT SOFTWARE & TECHNOLOGY STUDIO</span><span>THE AFTER — 01</span></div>
 <div className="opening-title"><h1>Ideas today.<br/><em>What's next?</em></h1><div className="opening-intro"><p>We design and engineer digital products, intelligent workflows and systems that move businesses forward.</p><Link href="/contact" className="opening-link">Start a conversation <ArrowUpRight size={19}/></Link></div></div>
 <div className="opening-image" data-photo-motion><Photography photo="engineers" priority sizes="100vw" decorative/><div className="opening-image-caption"><span>01 / THE WORK OF MAKING</span><a href="#services">Enter the exhibition <ArrowDown size={19}/></a></div></div>
 <div className="opening-footer"><span>PRODUCT ENGINEERING / AI / CLOUD</span><span>ILLUSTRATIVE PHOTOGRAPHY</span></div>
 </section>}
