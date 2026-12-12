"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, RotateCw, Layers } from "lucide-react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import EngineeringViewer from "@/components/3d/EngineeringViewer";
import { experienceModes } from "@/lib/data/experience";
import { services } from "@/lib/data/services";
import { useWebGLSupport } from "@/hooks/useWebGLSupport";
import styles from "./Studio.module.css";

gsap.registerPlugin(useGSAP);

export default function Hero() {
  const [selected, setSelected] = useState<string>(experienceModes[0].id);
  const [exploded, setExploded] = useState(true);
  const [view, setView] = useState(0);
  const [sceneFailed, setSceneFailed] = useState(false);
  const reduced = useReducedMotion();
  const { supported, checked } = useWebGLSupport();
  const section = useRef<HTMLElement>(null);
  const progress = useRef<HTMLDivElement>(null);
  const mode = experienceModes.find(item => item.id === selected) ?? experienceModes[0];
  const service = services.find(item => item.id === mode.id) ?? services[0];
  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(progress.current, { scaleX: 0 }, {
        scaleX: 1, ease: "none",
        scrollTrigger: { trigger: section.current, start: "top top", end: "bottom top", scrub: true },
      });
    });
    return () => media.revert();
  }, { scope: section });
  return (
    <section ref={section} id="home" className={styles.hero}>
      <div className="container relative">
        <div className={styles.eyeline}><span>Independent technology studio</span><span>Ideas today / A better tomorrow</span></div>
        <div className={styles.heroGrid}>
          <div className={styles.intro}>
            <motion.p initial={reduced ? false : { y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className={styles.kicker}>01 / From idea to reality</motion.p>
            <motion.h1 initial={reduced ? false : { y: 18, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: reduced ? 0 : 0.65 }} className={styles.headline}>
              Make what<br className="hidden sm:block" /> comes <em>next.</em>
            </motion.h1>
            <p className={styles.lead}>We design and engineer software that makes your business work better. From the first idea to the systems that keep it running.</p>
            <div className={styles.actions}>
              <Link className={styles.primary} href="/contact">Start a project <ArrowRight size={17} /></Link>
              <Link className={styles.secondary} href="#services">Explore capabilities <ArrowDown size={16} /></Link>
            </div>
            <p className={styles.small}>Software engineering / AI / Cloud / Digital products</p>
          </div>
          <div className={styles.viewer}>
            <div className={styles.viewerTop}><span>THE AFTER / SYSTEM 01</span><span>Interactive concept</span></div>
            <div className={styles.scene}>
              <EngineeringViewer selected={selected} exploded={exploded} view={view} supported={checked && supported && !sceneFailed} onSceneError={() => setSceneFailed(true)} />
              <div className={styles.sceneLabel}><span style={{ backgroundColor: mode.color }} />{mode.layer} layer</div>
            </div>
            <div className={styles.controls}>
              <button type="button" aria-pressed={exploded} onClick={() => setExploded(v => !v)}><Layers size={16} />{exploded ? "Assemble" : "Explode"}</button>
              {supported && !sceneFailed && !reduced && <button type="button" onClick={() => setView(v => (v + 1) % 4)}><RotateCw size={16} /> Rotate view</button>}
              <span>Illustrative system</span>
            </div>
          </div>
        </div>
        <div className={styles.selector}>
          <div className={styles.selectorLabel}>What do you want to achieve?</div>
          <div className={styles.modeGrid} role="group" aria-label="Select your business goal">
            {experienceModes.map((item, index) => (
              <button type="button" key={item.id} aria-pressed={selected === item.id} onClick={() => setSelected(item.id)} className={styles.mode}>
                <span>0{index + 1}</span>{item.label}<ArrowRight size={14} aria-hidden="true" />
              </button>
            ))}
          </div>
          <div className={styles.result} aria-live="polite">
            <motion.div key={mode.id} initial={reduced ? false : { opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduced ? 0 : 0.24 }}>
              <span className={styles.kicker}>{service.title}</span>
              <p>{mode.outcome}</p>
            </motion.div>
            <div className={styles.resultLinks}>
              <Link href={`/services?service=${encodeURIComponent(service.slug)}`}>See the approach <ArrowRight size={15} /></Link>
              <Link href={`/contact?service=${encodeURIComponent(service.slug)}`}>Discuss this need <ArrowRight size={15} /></Link>
            </div>
          </div>
        </div>
        <div className={styles.progress} aria-hidden="true"><div ref={progress} /></div>
      </div>
    </section>
  );
}
