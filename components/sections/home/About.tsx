import { Check, Target } from "lucide-react";
import Image from "next/image";
import aboutImg from "@/public/images/about.jpg";
import officeImg from "@/public/images/office.jpg";
import { site, values } from "@/lib/data/company";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/MotionPrimitives";

export default function About() {
  return (
    <section id="about" className="bg-white py-20 lg:py-28">
      <div className="container grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative">
          <div className="relative overflow-hidden rounded-2xl shadow-card">
            <Image
              src={aboutImg}
              alt="A team collaborating around a project plan"
              placeholder="blur"
              sizes="(min-width: 1024px) 560px, 100vw"
              className="aspect-[5/4] h-auto w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-10 -right-4 hidden w-56 overflow-hidden rounded-xl border-4 border-white shadow-card-hover sm:block lg:-right-10">
            <Image src={officeImg} alt="A contemporary collaborative workspace" placeholder="blur" sizes="224px" className="aspect-[4/3] h-auto w-full object-cover" />
          </div>
        </Reveal>

        <div>
          <Reveal>
            <span className="eyebrow">
              <span className="h-px w-6 bg-current" aria-hidden />
              About The After
            </span>
            <h2 className="mt-4 text-3xl leading-tight sm:text-4xl lg:text-[2.75rem]">
              Thoughtful engineering for what comes next.
            </h2>
            <p className="mt-5 text-base sm:text-lg">
              THE AFTER brings together software development, IT consulting, and technology engineering under one idea:
              thoughtful decisions today can create a better tomorrow. We focus on understanding the problem before choosing
              the technology.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-5">
            <div className="flex gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand-blue/10 text-brand-blue">
                <Target className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-base">Our Mission</h3>
                <p className="mt-1 text-sm">
                  {site.mission}
                </p>
              </div>
            </div>
          </Reveal>

          <Stagger className="mt-6 space-y-4">
            {values.map((v) => (
              <StaggerItem key={v.title} className="flex gap-3">
                <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-gradient text-white">
                  <Check className="h-3 w-3" strokeWidth={3} />
                </span>
                <p className="text-sm sm:text-base">
                  <strong className="font-semibold text-ink">{v.title}:</strong> {v.text}
                </p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>

    </section>
  );
}
