export default function SceneFallback({ label = "Interactive system visualization" }: { label?: string }) {
  return (
    <div
      className="relative flex min-h-[22rem] items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#0b1428]"
      role="img"
      aria-label={label}
    >
      <div className="absolute inset-0 grid-pattern opacity-30" aria-hidden />
      <div className="relative flex h-52 w-52 items-center justify-center rounded-full border border-brand-cyan/20">
        <div className="absolute h-40 w-40 rounded-full border border-brand-blue/40" />
        <div className="absolute h-28 w-28 rotate-45 border border-brand-cyan/40" />
        <div className="h-16 w-16 rotate-45 rounded-xl border border-brand-cyan/70 bg-brand-blue/25 shadow-[0_0_60px_rgba(0,194,255,0.2)]" />
      </div>
      <span className="absolute bottom-5 left-5 text-xs uppercase tracking-[0.18em] text-slate-400">{label}</span>
    </div>
  );
}
