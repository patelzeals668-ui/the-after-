import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import Photography from "@/components/ui/Photography";
import type { PhotoKey } from "@/lib/data/photography";

const scenes: { number: string; label: string; title: string; description: string; photo: PhotoKey; href: string; link: string }[] = [
  { number:"01", label:"Software engineering", title:"Make what comes next.", description:"Software development, IT consulting and technology engineering for the challenges your business faces today.", photo:"engineers", href:"/contact", link:"Start a project" },
  { number:"02", label:"AI & automation", title:"Technology at work.", description:"Connect people, information and real processes. Make repetitive work simpler while keeping human judgment where it matters.", photo:"manufacturing", href:"/services?service=ai-automation", link:"Explore automation" },
  { number:"03", label:"Cloud & architecture", title:"Built for what follows.", description:"Design the foundations that help digital products grow, operate reliably and adapt to change.", photo:"infrastructure", href:"/services?service=cloud-devops", link:"Explore cloud engineering" },
];

export default function Hero() {
  return <section id="home" aria-label="Technology in the real world" className="photo-story">
    {scenes.map((scene,i) => <article key={scene.number} className={`photo-chapter photo-chapter-${i+1}`}>
      <div className="photo-chapter-media" data-photo-motion><Photography photo={scene.photo} priority={i===0} sizes="100vw" decorative/></div>
      <div className="photo-chapter-shade" aria-hidden="true"/>
      <div className="studio-shell photo-chapter-content">
        <div className="photo-chapter-top"><span>THE AFTER / {scene.label}</span><span>0{i+1} — 03</span></div>
        <div className="photo-chapter-copy">
          {i===0?<h1>{scene.title}</h1>:<h2>{scene.title}</h2>}
          <p>{scene.description}</p>
          <Link href={scene.href} className="photo-cta">{scene.link}<ArrowUpRight size={20}/></Link>
        </div>
        <div className="photo-chapter-bottom"><span>Ideas today. A better tomorrow.</span>{i===0?<a href="#services">Explore services <ArrowDown size={16}/></a>:<span>Context photography</span>}</div>
      </div>
    </article>)}
  </section>;
}
