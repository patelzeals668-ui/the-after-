"use client";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main id="main-content" className="container flex min-h-[65vh] flex-col items-start justify-center py-24">
      <p className="eyebrow">Unexpected issue</p>
      <h1 className="mt-4 text-4xl">This page could not be loaded.</h1>
      <p className="mt-4 max-w-xl">Try again, or return to the homepage. No project information has been submitted.</p>
      <button type="button" onClick={reset} className="btn-primary mt-7">Try again</button>
    </main>
  );
}
