import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-svh place-items-center px-4 text-center">
      <div>
        <p className="font-serif text-8xl text-brand">404</p>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">This page doesn&apos;t exist.</h1>
        <p className="mt-3 text-muted">It may have moved, or the link might be mistyped.</p>
        <Link href="/" className="group mt-8 inline-flex items-center gap-2 rounded-full bg-brand-gradient px-7 py-4 font-medium text-white">
          Back to home <span className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
        </Link>
      </div>
    </main>
  );
}
