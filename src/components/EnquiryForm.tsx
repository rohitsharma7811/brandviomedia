"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { parseEnquiry } from "@/lib/enquiry";
import { SITE, WEB3FORMS_ACCESS_KEY } from "@/lib/site";

type EnquiryState = { ok: boolean; message: string } | null;

const fallback = `Please email me at ${SITE.email}.`;

// Submits straight from the browser to Web3Forms (its free plan rejects server-side requests).
async function sendEnquiry(fd: FormData): Promise<EnquiryState> {
  // honeypot: real users never see this field, so pretend success to bots
  if (fd.get("botcheck")) return { ok: true, message: "Thanks! I'll be in touch within 24 hours." };

  const { data, error } = parseEnquiry(fd);
  if (!data) return { ok: false, message: error };

  const body = new FormData();
  body.append("access_key", WEB3FORMS_ACCESS_KEY);
  body.append("subject", `New enquiry: ${data.service} — ${data.name} (${data.country})`);
  body.append("from_name", `${SITE.name} website`);
  body.append("name", data.name);
  body.append("email", data.email); // Web3Forms sets this as reply-to
  body.append("Phone / WhatsApp", data.phone || "-");
  body.append("Company / Website", data.company || "-");
  body.append("Country", data.country);
  body.append("Service", data.service);
  body.append("Found you via", data.source || "-");
  body.append("message", data.message);

  try {
    const res = await fetch("https://api.web3forms.com/submit", { method: "POST", headers: { Accept: "application/json" }, body });
    const result = await res.json();
    if (!result.success) throw new Error(result.message);
  } catch (e) {
    console.error("Enquiry failed", e);
    return { ok: false, message: `Something went wrong sending your message. ${fallback}` };
  }
  return { ok: true, message: "Thanks! I'll get back to you within 24 hours (your time zone)." };
}

const COUNTRIES = ["United States", "United Kingdom", "Canada", "Australia", "UAE", "Germany", "Singapore", "India", "Other"];
const SERVICES = ["Free website audit", "Landing page", "Figma UI/UX design", "Figma → Website (end to end)", "Figma to code only", "Website redesign", "SEO & performance", "Monthly care plan", "Not sure yet"];
const SOURCES = ["Google search", "LinkedIn", "Referral / word of mouth", "Upwork / Fiverr", "Social media", "AI assistant (ChatGPT, Gemini…)", "Other"];

const field =
  "w-full rounded-xl border border-line bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-muted/70 outline-none transition focus:border-brand focus:bg-white/[0.06]";

export default function EnquiryForm() {
  const [state, setState] = useState<EnquiryState>(null);
  const [pending, setPending] = useState(false);
  const serviceRef = useRef<HTMLSelectElement>(null);

  // package buttons carry data-service; pre-select that service when one is clicked
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const service = (e.target as Element).closest<HTMLElement>("[data-service]")?.dataset.service;
      if (service && serviceRef.current) serviceRef.current.value = service;
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  // conversion event for Google Analytics (no-op when GA isn't configured)
  useEffect(() => {
    if (state?.ok) (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag?.("event", "generate_lead");
  }, [state]);

  if (state?.ok)
    return (
      <div role="status" className="flex min-h-80 flex-col items-center justify-center gap-3 text-center">
        <div className="grid h-14 w-14 place-items-center rounded-full bg-brand-gradient text-2xl text-white">✓</div>
        <p className="text-lg">{state.message}</p>
      </div>
    );

  return (
    <form
      onSubmit={async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setPending(true);
        setState(await sendEnquiry(new FormData(e.currentTarget)));
        setPending(false);
      }}
      className="grid gap-4 sm:grid-cols-2"
    >
      <label className="sr-only" htmlFor="botcheck">Leave empty</label>
      <input id="botcheck" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" />

      <Field label="Full name *"><input name="name" required maxLength={100} autoComplete="name" className={field} /></Field>
      <Field label="Work email *"><input name="email" type="email" required maxLength={200} autoComplete="email" className={field} /></Field>
      <Field label="Phone / WhatsApp"><input name="phone" type="tel" maxLength={40} autoComplete="tel" className={field} /></Field>
      <Field label="Company / Website"><input name="company" maxLength={150} className={field} /></Field>
      <Field label="Country *">
        <select name="country" required defaultValue="" className={field}>
          <option value="" disabled>Select country</option>
          {COUNTRIES.map((c) => <option key={c} className="bg-panel">{c}</option>)}
        </select>
      </Field>
      <Field label="Service needed *">
        <select ref={serviceRef} name="service" required defaultValue="" className={field}>
          <option value="" disabled>Select a service</option>
          {SERVICES.map((s) => <option key={s} className="bg-panel">{s}</option>)}
        </select>
      </Field>
      <Field label="How did you hear about me?" full>
        <select name="source" defaultValue="" className={field}>
          <option value="">Select (optional)</option>
          {SOURCES.map((s) => <option key={s} className="bg-panel">{s}</option>)}
        </select>
      </Field>
      <Field label="Tell me about your goals *" full>
        <textarea name="message" required rows={5} maxLength={4000} className={field} placeholder="e.g. We need a 5-page website for our US consulting firm. We have a logo but no design yet…" />
      </Field>

      {state && !state.ok && <p role="alert" className="text-sm text-red-400 sm:col-span-2">{state.message}</p>}

      <button
        disabled={pending}
        className="group flex items-center justify-center gap-2 rounded-full bg-brand-gradient px-8 py-4 font-medium text-white disabled:opacity-60 sm:col-span-2"
      >
        {pending ? "Sending…" : "Send enquiry"}
        <span className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
      </button>
      <p className="text-xs text-muted sm:col-span-2">I reply within 24 hours. NDA available on request.</p>
    </form>
  );
}

function Field({ label, full, children }: { label: string; full?: boolean; children: React.ReactNode }) {
  return (
    <label className={`grid gap-2 text-sm text-muted ${full ? "sm:col-span-2" : ""}`}>
      {label}
      {children}
    </label>
  );
}
