import Image from "next/image";
import LazyGlobe from "@/components/LazyGlobe";
import Motion from "@/components/Motion";
import EnquiryForm from "@/components/EnquiryForm";
import ServicesBento from "@/components/ServicesBento";
import MobileMenu from "@/components/MobileMenu";
import LocalTime from "@/components/LocalTime";
import { SITE } from "@/lib/site";

const u = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1200&q=80`;

const NAV: [string, string][] = [
  ["#services", "Services"],
  ["#pricing", "Packages"],
  ["#process", "Process"],
  ["#faq", "FAQ"],
  ["#contact", "Contact"],
];

const TOOLS = ["Figma", "Next.js", "React", "WordPress", "Shopify", "Webflow", "Tailwind CSS", "GSAP", "Three.js", "Google Analytics"];

// The founder's own commitments. When real client quotes are available, swap them in (same shape: q, name, role).
const PROMISES = [
  { t: "Communication", q: "You get weekly progress updates, a live Figma link from day one, and replies within 24 hours, in your time zone." },
  { t: "Confidentiality", q: "Happy to sign an NDA before we start. Your ideas, data and accounts stay private, during the project and after it." },
  { t: "After launch", q: "I don't disappear when the site goes live: 30 days of free support, and I'm one message away whenever you need changes." },
];

const CONTACT_LINKS = [
  SITE.email && { href: `mailto:${SITE.email}`, label: SITE.email },
  SITE.whatsapp && { href: `https://wa.me/${SITE.whatsapp}`, label: "WhatsApp" },
  SITE.linkedin && { href: SITE.linkedin, label: "LinkedIn" },
].filter((l): l is { href: string; label: string } => Boolean(l));

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: SITE.name,
  url: SITE.url,
  description: SITE.description,
  address: { "@type": "PostalAddress", addressCountry: "IN" },
  areaServed: ["US", "GB", "CA", "AU", "AE", "DE", "SG", "IN"],
  serviceType: ["Web design", "Web development", "Landing pages", "UI/UX design", "Figma to website"],
};

const PRICING = [
  {
    name: "Landing Page",
    service: "Landing page",
    note: "1 page · ~7 days",
    blurb: "One high-converting page for a launch, campaign or product.",
    items: ["Custom design (no templates)", "Mobile-first & lightning fast", "Contact / lead form to your inbox", "Basic SEO & analytics", "2 revision rounds", "Delivered in ~7 days"],
  },
  {
    name: "Figma Design",
    service: "Figma UI/UX design",
    note: "Up to 5 screens · ~10 days",
    blurb: "Professional UI/UX design you can hand to any developer.",
    items: ["Desktop + mobile layouts", "Mini design system (colours, type, components)", "Clickable prototype", "Editable Figma source file", "3 revision rounds", "Delivered in ~10 days"],
  },
  {
    name: "Figma → Website",
    service: "Figma → Website (end to end)",
    note: "Up to 8 pages · end to end",
    blurb: "End to end: strategy, Figma design, development and launch.",
    items: ["Everything in Figma Design", "Next.js / WordPress / Shopify build", "CMS so you can edit content", "Animations & interactions", "SEO, speed & hosting setup", "30 days of free support"],
    featured: true,
  },
  {
    name: "Custom & Ongoing",
    service: "Not sure yet",
    note: "Tailored scope",
    blurb: "Larger builds, web apps, e-commerce or a monthly retainer.",
    items: ["E-commerce & custom features", "Integrations (CRM, payments, APIs)", "Monthly care plans", "Priority support", "Flexible scope", "Detailed quote within 24h"],
  },
];

const ADDONS = ["Figma to code only (you have the design)", "Extra pages or sections", "Logo & brand basics", "Copywriting"];

// TODO: link these cards to your real projects (live URL or case study)
const WORK = [
  { img: u("1460925895917-afdab827c52f"), tag: "SaaS & Startups", t: "Product & marketing sites", d: "Clear messaging, fast pages and sign-up flows that convert." },
  { img: u("1556761175-b413da4baf72"), tag: "E-commerce", t: "Online stores", d: "Shopify and custom storefronts built for speed and sales." },
  { img: u("1551288049-bebda4e38f71"), tag: "Business", t: "Company & service websites", d: "Professional sites that make small teams look world-class." },
];

// typical timeline for a Figma → Website project; landing pages run faster
const PROCESS = [
  ["01", "Day 1", "Discovery call", "A free 30-minute call to understand your goals, audience and timeline."],
  ["02", "Week 1–2", "Design in Figma", "You see and approve every screen before a single line of code."],
  ["03", "Week 2–4", "Build & test", "Clean, fast code tested on every device and browser."],
  ["04", "Launch + 30 days", "Launch & support", "I handle the launch and stay with you after it goes live."],
];

// TODO: keep only industries you have actually worked in
const INDUSTRIES = ["SaaS & Tech", "E-commerce & D2C", "Professional services", "Healthcare & Wellness", "Real estate", "Education", "Hospitality & Travel", "Startups"];

const FAQ = [
  ["Do you work with clients outside India?", "Yes, most of my clients are in the US, UK, Europe and Australia. I keep overlapping hours with your time zone for calls and quick replies."],
  ["How do payments work?", "Usually 50% upfront and 50% before launch. International clients can pay via PayPal, Wise or bank transfer; Indian clients via UPI or bank transfer."],
  ["Will I own the website and design files?", "Yes, 100%. You get the Figma files, the code and full access to your hosting and domain."],
  ["I already have a Figma design. Can you just build it?", "Absolutely. I'll build it pixel-perfect and fully responsive. Send me the Figma link for a quote."],
  ["What if I need changes after launch?", "Every website includes free support after launch. After that, you can add changes as needed or choose a monthly care plan."],
];

export default function Home() {
  return (
    <main className="overflow-x-clip">
      <Motion />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />

      {/* NAV */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-ink/70 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
          <a href="#" aria-label={`${SITE.name} home`} className="shrink-0">
            <Image src="/brand/brandvio-logo.svg" alt={SITE.name} width={342} height={92} priority unoptimized className="h-9 w-auto sm:h-10" />
          </a>
          <div className="hidden gap-8 text-sm text-muted md:flex">
            {NAV.slice(0, 4).map(([href, label]) => (
              <a key={href} href={href} className="hover:text-white">{label}</a>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <a href="#contact" data-service="Free website audit" className="rounded-full bg-white px-5 py-2 text-sm font-medium text-ink transition hover:bg-brand-gradient hover:text-white">
              Free audit
            </a>
            <MobileMenu links={NAV} />
          </div>
        </nav>
      </header>

      {/* HERO */}
      <section className="relative mx-auto grid min-h-svh max-w-7xl grid-cols-1 items-center gap-8 px-4 pt-28 pb-16 sm:px-6 lg:grid-cols-2">
        <div className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-violet/20 blur-[140px]" />
        <div className="relative z-10">
          <p className="hero-fade mb-6 inline-flex items-center gap-2 rounded-full border border-line px-4 py-1.5 text-xs text-muted">
            <span className="h-2 w-2 animate-pulse rounded-full bg-brand-gradient" /> Now booking new projects
          </p>
          <h1 className="text-5xl leading-[1.02] font-semibold tracking-tight sm:text-6xl xl:text-7xl">
            <span className="hero-line block overflow-hidden pb-1"><span className="block">From Figma</span></span>
            <span className="hero-line block overflow-hidden pb-1"><span className="block">to a website that</span></span>
            <span className="hero-line block overflow-hidden pb-2"><span className="block font-serif text-gradient pr-2">wins clients.</span></span>
          </h1>
          <p className="hero-fade mt-6 max-w-xl text-lg text-muted">
            I&apos;m an independent designer &amp; developer with <span className="text-white">13+ years of experience</span> and{" "}
            <span className="text-white">50+ websites delivered</span> from scratch to launch, for businesses worldwide. Senior
            quality, fair pricing, and you always work directly with me.
          </p>
          <div className="hero-fade mt-10 flex flex-wrap gap-4">
            <a href="#contact" data-service="Free website audit" className="group flex items-center gap-2 rounded-full bg-brand-gradient px-7 py-4 font-medium text-white">
              Get a free website audit <span className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
            </a>
            <a href="#pricing" className="rounded-full border border-line px-7 py-4 font-medium transition hover:border-brand hover:bg-brand-gradient hover:text-white">
              See packages
            </a>
          </div>
        </div>
        <div className="hero-globe relative aspect-square w-full max-w-[640px] justify-self-center">
          <LazyGlobe />
          <p className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 text-xs tracking-widest text-muted uppercase">
            ⟲ Drag to explore
          </p>
        </div>
      </section>

      {/* TOOLS MARQUEE */}
      <div className="border-y border-line py-6" aria-label="Tools I work with">
        <div className="marquee flex w-max gap-12 text-2xl text-muted">
          {[...TOOLS, ...TOOLS].map((m, i) => (
            <span key={i} className="flex items-center gap-12 whitespace-nowrap">
              {m} <span className="text-brand">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* STATS */}
      <section className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 py-24 sm:px-6 md:grid-cols-4">
        {[
          [13, "+", "Years of experience"],
          [50, "+", "Websites delivered"],
          [24, "h", "Reply time, any time zone"],
          [100, "%", "Built from scratch, no templates"],
        ].map(([n, s, l]) => (
          <div key={l} className="reveal">
            <p className="text-5xl font-semibold sm:text-6xl">
              <span data-count={n}>{n}</span>
              <span className="text-brand">{s}</span>
            </p>
            <p className="mt-2 text-muted">{l}</p>
          </div>
        ))}
      </section>
      {/* ABOUT */}
      <section className="mx-auto grid max-w-7xl items-center gap-14 px-4 py-24 sm:px-6 lg:grid-cols-2">
        <div className="reveal relative aspect-[4/5] overflow-hidden rounded-3xl">
          {/* TODO: swap for your own photo, people trust a real face */}
          <Image src={u("1522071820081-009f0129c71c")} alt="Designing and building websites" fill sizes="(min-width: 1024px) 50vw, 100vw" className="parallax scale-110 object-cover" />
          <div className="absolute inset-x-6 bottom-6 rounded-2xl border border-line bg-ink/70 p-5 backdrop-blur-xl">
            <p className="text-sm text-muted">Available for calls in your time zone</p>
            <p className="mt-1 font-medium">🇺🇸 EST · 🇬🇧 GMT · 🇦🇪 GST · 🇦🇺 AEST · 🇮🇳 IST</p>
          </div>
        </div>
        <div>
          <SectionTitle kicker="Why work with me" title={<>A new studio. <em className="font-serif text-gradient pr-1">13 years of craft.</em></>} />
          <p className="reveal mt-6 text-lg text-muted">
            After more than a decade designing and building websites, I started this studio to work the way clients
            actually want: no account managers, no junior hand-offs, no surprise invoices. Just one experienced person
            who takes your project from the first Figma frame to a fast, live website.
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {[
              ["Direct access", "You talk to the person designing and coding your site, every time."],
              ["End-to-end", "Strategy, design, development, SEO and launch, all under one roof."],
              ["Fixed pricing", "Clear packages and written quotes. You know the cost before we start."],
              ["Built to last", "Clean code, documented handover, and support after launch."],
            ].map(([t, d]) => (
              <div key={t} className="reveal rounded-2xl border border-line p-6">
                <h3 className="text-lg font-medium">{t}</h3>
                <p className="mt-2 text-sm text-muted">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
        <SectionTitle kicker="What I do" title={<>Design, build, launch, <em className="font-serif text-gradient pr-1">grow.</em></>} />
        <ServicesBento />
        <div className="reveal mt-10">
          <p className="text-sm tracking-widest text-brand uppercase">Industries I work with</p>
          <ul className="mt-4 flex flex-wrap gap-3">
            {INDUSTRIES.map((i) => (
              <li key={i} className="rounded-full border border-line px-4 py-2 text-sm text-muted">{i}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* AUDIT CTA BAND */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="reveal flex flex-col items-start justify-between gap-8 rounded-[2rem] bg-brand-gradient p-8 text-white sm:p-12 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Not sure what your website needs?</h2>
            <p className="mt-3 text-white/80">
              Get a free website audit: a short video review of your site&apos;s speed, SEO, AI-search readiness and user
              experience, with clear next steps. No obligation.
            </p>
          </div>
          <a href="#contact" data-service="Free website audit" className="group flex shrink-0 items-center gap-2 rounded-full bg-ink px-7 py-4 font-medium text-white">
            Get my free audit <span className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
          </a>
        </div>
      </section>

      {/* WORK TYPES */}
      <section id="work" className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
        <SectionTitle kicker="What I build" title={<>Websites for every <em className="font-serif text-gradient pr-1">stage of growth.</em></>} />
        <p className="reveal mt-6 flex max-w-2xl gap-3 text-muted">
          <span aria-hidden>🔒</span>
          Most of my client work is under NDA, so it isn&apos;t published here. On a call, I&apos;m happy to walk you through
          live projects similar to yours.
        </p>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {WORK.map((w) => (
            <article key={w.t} className="reveal group overflow-hidden rounded-3xl border border-line bg-panel">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image src={w.img} alt={w.t} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition duration-700 group-hover:scale-110" />
              </div>
              <div className="p-6">
                <p className="text-xs tracking-widest text-brand uppercase">{w.tag}</p>
                <h3 className="mt-3 text-xl font-medium">{w.t}</h3>
                <p className="mt-1 text-sm text-muted">{w.d}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6">
        <div className="pointer-events-none absolute top-1/3 left-1/2 -z-10 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-violet/15 blur-[140px]" />
        <SectionTitle kicker="Packages" title={<>Pick a starting point. <em className="font-serif text-gradient pr-1">Get a fixed quote.</em></>} />
        <p className="reveal mt-6 max-w-2xl text-muted">
          Every project is different, so I quote each one individually. Tell me what you need and you&apos;ll get a fixed
          written quote within 24 hours, in USD, GBP, EUR, AED or INR.
        </p>
        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {PRICING.map((p) => (
            <div
              key={p.name}
              className={`reveal relative flex flex-col rounded-3xl border p-8 ${p.featured ? "border-brand bg-brand/6" : "border-line bg-panel"}`}
            >
              {p.featured && (
                <span className="absolute -top-3 left-8 rounded-full bg-brand-gradient px-3 py-1 text-xs font-medium text-white">Most popular</span>
              )}
              <h3 className="text-lg font-medium">{p.name}</h3>
              <p className="mt-2 min-h-12 text-sm text-muted">{p.blurb}</p>
              <p className="mt-6 text-4xl font-semibold">Let&apos;s talk</p>
              <p className="mt-1 text-sm text-muted">{p.note}</p>
              <ul className="mt-8 flex-1 space-y-3 text-sm">
                {p.items.map((i) => (
                  <li key={i} className="flex gap-3">
                    <span className="text-brand">✓</span>
                    {i}
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                data-service={p.service}
                className={`group mt-8 flex items-center justify-center gap-2 rounded-full px-6 py-3 font-medium transition ${p.featured ? "bg-brand-gradient text-white" : "border border-line hover:border-brand hover:bg-brand-gradient hover:text-white"}`}
              >
                Request a quote
                {p.featured && <span className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>}
              </a>
            </div>
          ))}
        </div>
        <div className="reveal mt-10 grid gap-x-10 gap-y-3 rounded-3xl border border-line p-8 sm:grid-cols-2">
          <p className="text-sm tracking-widest text-brand uppercase sm:col-span-2">Also available</p>
          {ADDONS.map((t) => (
            <p key={t} className="flex gap-3 border-b border-line pb-3 text-sm text-muted">
              <span className="text-brand">+</span>
              {t}
            </p>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section id="process" className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
        <SectionTitle kicker="How it works" title={<>From first call to <em className="font-serif text-gradient pr-1">launch day.</em></>} />
        <div className="mt-14 grid gap-6 md:grid-cols-4">
          {PROCESS.map(([n, when, t, d]) => (
            <div key={n} className="step reveal group relative pt-6">
              <div className="absolute inset-x-0 top-0 h-0.5 bg-line">
                <div className="step-bar h-full origin-left bg-brand-gradient" />
              </div>
              <p className="font-serif text-5xl text-brand transition-colors duration-500 group-data-[active=false]:text-white/20">{n}</p>
              <p className="mt-4 w-fit rounded-full border border-line px-3 py-1 text-xs text-muted">{when}</p>
              <h3 className="mt-3 text-xl font-medium">{t}</h3>
              <p className="mt-2 text-sm text-muted">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
        <SectionTitle kicker="My promise" title={<>What you can <em className="font-serif text-gradient pr-1">count on.</em></>} />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {PROMISES.map((p) => (
            <figure key={p.t} className="reveal flex flex-col justify-between rounded-3xl border border-line bg-panel p-8">
              <div>
                <p className="text-xs tracking-widest text-brand uppercase">{p.t}</p>
                <blockquote className="mt-4 text-lg leading-relaxed">“{p.q}”</blockquote>
              </div>
              <figcaption className="mt-8 flex items-center gap-4">
                <Image src="/brand/brandvio-icon.svg" alt="" width={48} height={48} unoptimized className="h-12 w-12" />
                <div>
                  <p className="font-medium">Founder</p>
                  <p className="text-sm text-muted">{SITE.name} · India</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-4xl px-4 py-24 sm:px-6">
        <SectionTitle kicker="FAQ" title={<>Questions, <em className="font-serif text-gradient pr-1">answered.</em></>} />
        <div className="mt-12 divide-y divide-line border-y border-line">
          {FAQ.map(([q, a]) => (
            <details key={q} className="reveal group py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-medium">
                {q}
                <span className="text-2xl text-brand transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-4 text-muted">{a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6">
        <div className="pointer-events-none absolute right-0 bottom-0 -z-10 h-[500px] w-[700px] rounded-full bg-brand/10 blur-[140px]" />
        <div className="grid gap-12 rounded-[2rem] border border-line bg-panel/70 p-6 backdrop-blur sm:p-12 lg:grid-cols-[1fr_1.3fr]">
          <div className="reveal">
            <SectionTitle kicker="Let's talk" title={<>Have a project <em className="font-serif text-gradient pr-1">in mind?</em></>} />
            <p className="mt-6 text-muted">
              Tell me what you need. I&apos;ll reply within 24 hours with questions or a fixed quote, and we can jump on a
              free call at a time that suits you.
            </p>
            <ul className="mt-8 space-y-3 text-sm">
              <li>✦ Free website audit: speed, SEO &amp; UX video review</li>
              <li>✦ Free 30-minute discovery call</li>
              <li>✦ Pricing in USD, GBP, EUR, AED or INR</li>
              <li>✦ 50% upfront, 50% before launch</li>
            </ul>
            <div className="mt-8">
              <LocalTime />
            </div>
            {CONTACT_LINKS.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-3">
                {CONTACT_LINKS.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="rounded-full border border-line px-4 py-2 text-sm transition hover:border-brand hover:bg-brand-gradient hover:text-white">
                    {l.label}
                  </a>
                ))}
              </div>
            )}
          </div>
          <div className="reveal">
            <EnquiryForm />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 py-10 text-sm text-muted sm:flex-row sm:px-6">
          <p>
            <span className="font-semibold text-white">{SITE.name}</span> — Independent web design &amp; development, made in India.
          </p>
          <div className="flex flex-wrap gap-6">
            {CONTACT_LINKS.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="hover:text-white">{l.label}</a>
            ))}
            <a href="/privacy" className="hover:text-white">Privacy policy</a>
            <span>© 2026 {SITE.name}</span>
          </div>
        </div>
      </footer>

      {SITE.whatsapp && (
        <a
          href={`https://wa.me/${SITE.whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="fixed right-5 bottom-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-brand-gradient text-white shadow-lg transition hover:-translate-y-1"
        >
          <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor" aria-hidden>
            <path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm0 18.2a8.2 8.2 0 01-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1112 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 01-3.4-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 00-.7.3 3 3 0 00-.9 2.2 5.2 5.2 0 001.1 2.7 11.8 11.8 0 004.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 001.8-1.2 2.2 2.2 0 00.1-1.2c0-.1-.2-.2-.4-.3z" />
          </svg>
        </a>
      )}
    </main>
  );
}

function SectionTitle({ kicker, title }: { kicker: string; title: React.ReactNode }) {
  return (
    <div className="reveal">
      <p className="text-sm tracking-widest text-brand uppercase">{kicker}</p>
      <h2 className="mt-4 max-w-3xl text-4xl leading-tight font-semibold tracking-tight sm:text-5xl">{title}</h2>
    </div>
  );
}
