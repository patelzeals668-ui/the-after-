"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect,useRef,useState } from "react";
import { motion,AnimatePresence,useReducedMotion } from "framer-motion";
import { ArrowUpRight,Menu,X } from "lucide-react";
import { navLinks } from "@/lib/data/company";
export default function Navbar(){
 const [open,setOpen]=useState(false);const pathname=usePathname();const reduced=useReducedMotion();const trigger=useRef<HTMLButtonElement>(null);const panel=useRef<HTMLDivElement>(null);
 useEffect(()=>setOpen(false),[pathname]);
 useEffect(()=>{if(!open)return;panel.current?.querySelector<HTMLElement>("a")?.focus();const previous=document.body.style.overflow;document.body.style.overflow="hidden";const resize=()=>{if(window.innerWidth>=1024)setOpen(false)};window.addEventListener("resize",resize);return()=>{document.body.style.overflow=previous;window.removeEventListener("resize",resize)}},[open]);
 const current=(href:string)=>href==="/"?pathname==="/":pathname===href||pathname.startsWith(href+"/");
 const close=()=>{setOpen(false);trigger.current?.focus()};
 return <><header className="studio-nav"><div className="studio-shell studio-nav-inner"><Link href="/" className="studio-wordmark" aria-label="THE AFTER home">THE AFTER</Link><nav aria-label="Primary navigation" className="studio-nav-links">{navLinks.map(item=><Link key={item.href} href={item.href} aria-current={current(item.href)?"page":undefined}>{item.label}</Link>)}</nav><div className="studio-nav-action"><Link href="/contact" className="studio-nav-cta">Start a project <ArrowUpRight size={15}/></Link><button ref={trigger} className="studio-menu-button" type="button" aria-label={open?"Close menu":"Open menu"} aria-expanded={open} aria-controls={open?"studio-menu":undefined} onClick={()=>open?close():setOpen(true)}>{open?<X/>:<Menu/>}</button></div></div></header>
 <AnimatePresence>{open&&<motion.div id="studio-menu" ref={panel} role="dialog" aria-modal="true" aria-label="Navigation" className="studio-menu-panel" initial={reduced?false:{opacity:0,y:-12}} animate={{opacity:1,y:0}} exit={{opacity:0}} transition={{duration:reduced?0:.2}} onKeyDown={event=>{if(event.key==="Escape"){close();return;}if(event.key==="Tab"){const items=Array.from(panel.current?.querySelectorAll<HTMLElement>("a,button")??[]);if(!items.length)return;if(event.shiftKey&&document.activeElement===items[0]){event.preventDefault();items[items.length-1].focus()}else if(!event.shiftKey&&document.activeElement===items[items.length-1]){event.preventDefault();items[0].focus()}}}}><button type="button" onClick={close} className="studio-link">Close menu <X size={18}/></button><nav aria-label="Mobile navigation">{navLinks.map(item=><Link key={item.href} href={item.href} onClick={()=>setOpen(false)} aria-current={current(item.href)?"page":undefined}>{item.label}<ArrowUpRight size={24}/></Link>)}</nav></motion.div>}</AnimatePresence></>;
}
