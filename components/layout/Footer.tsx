import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { footerLinks } from "@/lib/data/company";
import Logo from "@/components/ui/Logo";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-navy text-slate-400">
      <div className="h-1 bg-brand-gradient" />
      <div className="container grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_0.8fr_1.2fr] lg:gap-10">
        <div>
          <Link href="/" aria-label="THE AFTER home"><Logo className="h-10 w-auto" /></Link>
          <p className="mt-5 max-w-xs text-sm leading-relaxed">
            Software development and IT consulting for businesses that build for tomorrow. Ideas today, a better tomorrow.
          </p>
          <Link href="/contact" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-brand-cyan">
            Discuss a project <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <nav aria-label="Services">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Services</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {footerLinks.services.map((l) => (
              <li key={l.label}>
                <Link href={l.href} className="transition-colors hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Company">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Company</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {footerLinks.company.map((l) => (
              <li key={l.label}>
                <Link href={l.href} className="transition-colors hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Industries">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Explore</h3>
          <ul className="mt-5 space-y-3 text-sm">
            <li><Link href="/industries" className="transition-colors hover:text-white">Industries</Link></li>
            <li><Link href="/work" className="transition-colors hover:text-white">Our work</Link></li>
            <li><Link href="/contact" className="transition-colors hover:text-white">Start a project</Link></li>
          </ul>
        </nav>
      </div>

      <div className="border-t border-white/10">
        <div className="container flex flex-col items-center justify-between gap-3 py-6 text-xs sm:flex-row">
          <p>&copy; {year} THE AFTER&trade;. All rights reserved.</p>
          <p>Ideas Today • A Better Tomorrow</p>
        </div>
      </div>
    </footer>
  );
}
