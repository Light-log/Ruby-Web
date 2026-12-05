import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Card } from "@/components/ui/card";
import { QuickEstimateCalculator } from "./calculator";

export const metadata: Metadata = {
  title: "Quotelio — Estimate, Quote & Invoice Maker for Contractors | DEVRUBY LLC",
  description:
    "Create professional contractor estimates, quotes, invoices, and receipts in 60 seconds. Works 100% offline, no account required, bilingual EN/ES PDFs, job photos, and profit tracking.",
  alternates: {
    canonical: "https://devruby.org/quotelio",
  },
};

const FEATURES = [
  {
    title: "60-Second Estimates",
    body: "12 trade catalogs (painting, plumbing, electrical, landscaping, roofing, HVAC, cleaning, remodeling & more) in English and Spanish.",
  },
  {
    title: "No Account · Your Data Is Yours",
    body: "Everything stays locally on your phone. Export full backups and CSV anytime. Cancel Pro and keep viewing and sharing every document.",
  },
  {
    title: "Bilingual PDF & Job Photos",
    body: "Switch PDFs between English and Spanish in one tap, attach up to 4 job photos, and get client signatures right on your screen.",
  },
  {
    title: "Get Paid Faster",
    body: "Convert approved estimates to invoices in one tap, send polite WhatsApp/SMS payment reminders, and track job expenses and real profit.",
  },
];

export default function QuotelioLandingPage() {
  return (
    <main className="min-h-screen bg-dark px-5 py-10 text-ivory sm:px-6 lg:py-16">
      <section className="mx-auto max-w-4xl">
        <div className="mb-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Image
              src="/logo-mark.webp"
              alt="DEVRUBY LLC"
              width={52}
              height={52}
              priority
              className="rounded-2xl shadow-glow"
            />
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-crimson">
                DEVRUBY LLC
              </p>
              <p className="mt-0.5 text-sm text-ivory-muted">
                Quotelio · Estimate &amp; Invoice Maker
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.14em] text-crimson">
            <Link href="/quotelio/privacidad" className="hover:underline">
              Privacy
            </Link>
            <Link href="/quotelio/terminos" className="hover:underline">
              Terms
            </Link>
          </div>
        </div>

        <div className="mb-10 border-b border-black/10 pb-8">
          <p className="mb-3 inline-flex rounded-full border border-crimson/20 bg-crimson/50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-crimson-dark">
            iOS &amp; Android · Offline-First · EN / ES
          </p>
          <h1 className="font-display text-4xl uppercase leading-tight text-ivory sm:text-5xl">
            Quotelio: Contractor Estimates in 60 Seconds
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-ivory-dim">
            Send professional PDF estimates, invoices, and receipts straight
            from the job site. Built for painters, plumbers, electricians,
            landscapers, and tradespeople. No account, no price hikes, no
            locked-in data.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="mailto:soporte@devruby.org?subject=Quotelio%20Early%20Access"
              className="inline-flex items-center rounded-xl bg-crimson px-5 py-3 text-sm font-bold uppercase tracking-wider text-white transition hover:opacity-90"
            >
              Get Quotelio · Support
            </a>
            <Link
              href="/quotelio/privacidad"
              className="inline-flex items-center rounded-xl border border-black/15 px-5 py-3 text-sm font-semibold text-ivory transition hover:border-crimson"
            >
              Privacy Policy
            </Link>
          </div>
        </div>

        <div className="mb-10 grid gap-4 sm:grid-cols-2">
          {FEATURES.map((f) => (
            <Card key={f.title} className="rounded-2xl p-6">
              <h3 className="font-display text-lg uppercase text-ivory">
                {f.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-ivory-dim">{f.body}</p>
            </Card>
          ))}
        </div>

        <QuickEstimateCalculator />

        <footer className="mt-10 border-t border-black/10 py-8 text-center text-xs text-ivory-muted">
          <p>
            Support:{" "}
            <a
              href="mailto:soporte@devruby.org"
              className="font-semibold text-crimson hover:underline"
            >
              soporte@devruby.org
            </a>{" "}
            ·{" "}
            <Link
              href="/quotelio/privacidad"
              className="font-semibold text-crimson hover:underline"
            >
              Privacy Policy
            </Link>{" "}
            ·{" "}
            <Link
              href="/quotelio/terminos"
              className="font-semibold text-crimson hover:underline"
            >
              Terms of Use
            </Link>
          </p>
          <p className="mt-2">© 2026 DEVRUBY LLC. All rights reserved.</p>
        </footer>
      </section>
    </main>
  );
}
