import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main-content" className="container flex min-h-[65vh] flex-col items-start justify-center py-24">
      <p className="eyebrow">404 / Not found</p>
      <h1 className="mt-4 text-4xl">This page isn&apos;t here.</h1>
      <p className="mt-4 max-w-xl">The address may have changed, or the page may no longer be available.</p>
      <Link href="/" className="btn-primary mt-7">Back to home</Link>
    </main>
  );
}
