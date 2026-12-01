import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy Policy — Brandvio Media", alternates: { canonical: "/privacy" } };

const contact = SITE.email ? (
  <a href={`mailto:${SITE.email}`} className="text-brand underline">{SITE.email}</a>
) : (
  <Link href="/#contact" className="text-brand underline">the contact form</Link>
);

export default function Privacy() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-24 sm:px-6">
      <Link href="/" className="text-sm text-muted hover:text-white">← Back to home</Link>
      <h1 className="mt-8 text-4xl font-semibold tracking-tight sm:text-5xl">Privacy policy</h1>
      <p className="mt-3 text-sm text-muted">Last updated: December 2026</p>

      <div className="mt-12 space-y-10 leading-relaxed text-muted [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-medium [&_h2]:text-white">
        <section>
          <h2>Who I am</h2>
          <p>{SITE.name} is an independent web design and development studio based in India. I am the data controller for the information you share through this website.</p>
        </section>
        <section>
          <h2>What I collect</h2>
          <p>When you send an enquiry I receive the details you enter: your name, email address, phone or WhatsApp number, company or website, country, the service you need, your budget and your message. I don&apos;t collect anything else through the form.</p>
        </section>
        <section>
          <h2>How I use it</h2>
          <p>Only to reply to your enquiry, prepare a quote and, if we work together, deliver the project. I never sell your data or add you to a mailing list without asking.</p>
        </section>
        <section>
          <h2>Where it is stored</h2>
          <p>Enquiries are delivered to my email inbox, hosted by Google (Gmail). The website itself may be hosted on infrastructure outside your country. These providers process data under their own security and privacy commitments.</p>
        </section>
        <section>
          <h2>Analytics</h2>
          <p>If enabled, I use Google Analytics in a cookieless mode to understand how many people visit and which pages are useful. It does not set advertising or tracking cookies.</p>
        </section>
        <section>
          <h2>How long I keep it</h2>
          <p>Enquiries that don&apos;t lead to a project are deleted within 12 months. Client project records are kept as long as needed for the work, invoicing and legal obligations.</p>
        </section>
        <section>
          <h2>Your rights</h2>
          <p>Depending on where you live (for example under the UK/EU GDPR or India&apos;s Digital Personal Data Protection Act), you can ask to access, correct or delete your data, or object to how it&apos;s used. Contact me via {contact} and I&apos;ll respond within 30 days.</p>
        </section>
      </div>
    </main>
  );
}
