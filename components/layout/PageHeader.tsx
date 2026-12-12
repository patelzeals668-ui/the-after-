import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export default function PageHeader({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow: string;
  title: string;
  description: string;
  action?: { label: string; href: string };
}) {
  return (
    <header className="relative overflow-hidden bg-navy-950 pb-16 pt-32 text-white sm:pt-36 lg:pb-20">
      <div className="grid-pattern absolute inset-0 opacity-60" aria-hidden />
      <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-brand-blue/20 blur-[120px]" aria-hidden />
      <div className="container relative">
        <p className="eyebrow text-brand-cyan">{eyebrow}</p>
        <h1 className="mt-5 max-w-4xl text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">{title}</h1>
        <p className="mt-6 max-w-2xl text-lg text-slate-300">{description}</p>
        {action && (
          <Link href={action.href} className="btn-gradient mt-8">
            {action.label} <ArrowUpRight className="h-4 w-4" />
          </Link>
        )}
      </div>
    </header>
  );
}
