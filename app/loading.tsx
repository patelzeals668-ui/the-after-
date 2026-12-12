export default function Loading() {
  return (
    <main className="container min-h-[60vh] py-32" aria-busy="true" aria-label="Loading page">
      <div className="h-3 w-32 animate-pulse bg-slate-200" />
      <div className="mt-6 h-12 max-w-2xl animate-pulse bg-slate-200" />
      <div className="mt-4 h-6 max-w-xl animate-pulse bg-slate-100" />
    </main>
  );
}
