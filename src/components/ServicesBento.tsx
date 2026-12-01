import Image from "next/image";

const icon = (d: string) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6" aria-hidden>
    <path d={d} />
  </svg>
);

const SMALL = [
  { t: "Landing Pages", d: "High-converting single pages for launches, ads and lead generation, live in about a week.", i: icon("M3 5h18v14H3zM3 9h18M7 13h6M7 16h4") },
  { t: "UI/UX Design in Figma", d: "Clean interfaces with a reusable design system and clickable prototypes.", i: icon("M12 3l8 8-8 10-8-10zM12 3v8m0 0l8 0m-8 0H4") },
  { t: "Website Redesign", d: "Turn a dated, slow site into a fast, modern one without losing your SEO.", i: icon("M4 12a8 8 0 0114-5.3L20 9M20 4v5h-5M20 12a8 8 0 01-14 5.3L4 15m0 5v-5h5") },
  { t: "SEO & Performance", d: "Technical SEO, Core Web Vitals and structured data, ready for Google AI Overviews and ChatGPT search.", i: icon("M4 19h16M7 16V11m5 5V7m5 9v-6") },
  { t: "Care & Growth", d: "Ongoing updates, new pages and fixes, so your site keeps improving.", i: icon("M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z") },
];

const tile =
  "reveal group relative isolate flex flex-col overflow-hidden rounded-3xl border border-line bg-panel p-7 transition duration-300 hover:-translate-y-1 hover:border-brand/50";

function Small({ t, d, i }: (typeof SMALL)[number]) {
  return (
    <a href="#contact" className={tile}>
      <span className="grid h-12 w-12 place-items-center rounded-2xl border border-line text-brand transition group-hover:border-brand group-hover:bg-brand-gradient group-hover:text-white">
        {i}
      </span>
      <h3 className="mt-8 text-xl font-medium">{t}</h3>
      <p className="mt-2 text-sm text-muted">{d}</p>
      <span className="mt-auto pt-6 text-sm text-brand opacity-0 transition group-hover:opacity-100">Request a quote →</span>
    </a>
  );
}

/** Bento layout: one featured tile (Figma → Website) plus five smaller service tiles. */
export default function ServicesBento() {
  const [landing, figma, ...rest] = SMALL;
  return (
    <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      <a href="#contact" className={`${tile} min-h-[420px] justify-end p-8 md:col-span-2 lg:row-span-2`}>
        <Image
          src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1400&q=80"
          alt="Website code on a laptop"
          fill
          sizes="(min-width: 1024px) 66vw, 100vw"
          className="-z-10 object-cover opacity-50 transition duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/70 to-transparent" />
        <span className="w-fit rounded-full bg-brand-gradient px-3 py-1 text-xs font-medium text-white">Most requested</span>
        <h3 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">Figma → Website</h3>
        <p className="mt-3 max-w-lg text-muted">
          End to end, from the first Figma frame to a fast, live website. Your design or mine, built pixel-perfect and
          ready to grow.
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          {["Next.js", "WordPress", "Shopify", "CMS", "Animations"].map((t) => (
            <span key={t} className="rounded-full border border-white/20 bg-ink/40 px-3 py-1 text-xs backdrop-blur">
              {t}
            </span>
          ))}
        </div>
      </a>
      <Small {...landing} />
      <Small {...figma} />
      {rest.map((s) => (
        <Small key={s.t} {...s} />
      ))}
    </div>
  );
}
