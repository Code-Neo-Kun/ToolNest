import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_EMAIL } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "ToolNest terms of service. Simple, plain English terms for using the free online tools.",
  alternates: { canonical: "/terms" },
  openGraph: {
    title: "Terms of Service | ToolNest",
    description:
      "ToolNest terms of service. Simple, plain English terms for using the free online tools.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "ToolNest Terms of Service" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og-image.png"],
  },
};

const LAST_UPDATED = "August 10, 2026";

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <div className="mb-10">
        <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white">
          Terms of Service
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Last updated: {LAST_UPDATED}
        </p>
        <div className="mt-4 rounded-xl bg-blue-50 border border-blue-200 px-5 py-4 text-sm text-blue-900 dark:bg-blue-950/30 dark:border-blue-800/40 dark:text-blue-200">
          <strong>Short version:</strong> Use the tools for lawful purposes. Output belongs 100% to you. Everything is provided as-is.
        </div>
      </div>

      <div className="space-y-8 text-slate-700 dark:text-slate-300 leading-relaxed">
        <section>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
            1. Acceptance of terms
          </h2>
          <p>
            By using ToolNest, you agree to these terms. If you do not agree, please discontinue use of the site.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
            2. Use of the service
          </h2>
          <p className="mb-3">You may use ToolNest for personal or commercial work. You agree not to:</p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>Use the site for unlawful or abusive activity</li>
            <li>Attempt to disrupt hosting infrastructure or scrape pages at excessive rates</li>
            <li>Redistribute the site as a misleading clone</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
            3. Ownership &amp; warranties
          </h2>
          <p>
            All outputs you generate (resized images, PDFs, formatted code, generated hashes/passwords) belong solely to you. Tools are provided &ldquo;as is&rdquo; without warranty; always verify critical outputs before production or compliance submission.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
            4. Voluntary support
          </h2>
          <p>
            Voluntary contributions via UPI or Buy Me a Coffee help fund hosting and development and do not unlock gated tiers since all core utilities are free.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
            5. Offline PWA &amp; service availability
          </h2>
          <p>
            ToolNest is engineered to run directly in modern desktop and mobile browsers and supports Progressive Web App (PWA) caching where available. Because tools operate locally on your hardware, large PDFs or high-resolution images depend on available device memory. We may add, update, or refine utilities over time without breaking core zero-upload principles.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
            6. Open-source transparency &amp; accuracy disclaimer
          </h2>
          <p>
            Calculators (including Indian GST, Income Tax, Salary CTC, SIP, EMI, and ROI tools) are provided strictly for estimation and educational planning. Always consult a qualified Chartered Accountant, legal advisor, or official portal specifications before filing compliance returns or formal applications.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
            7. Contact
          </h2>
          <p>
            Questions about these terms? Email{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-indigo-700 dark:text-indigo-400 hover:underline">
              {CONTACT_EMAIL}
            </a>
            .
          </p>
        </section>
      </div>

      <div className="mt-10 pt-6 border-t border-slate-200 dark:border-slate-700 flex flex-wrap gap-4 text-sm">
        <Link href="/privacy" className="font-medium text-indigo-700 dark:text-indigo-400 hover:underline">
          Privacy Policy
        </Link>
        <Link href="/about" className="font-medium text-indigo-700 dark:text-indigo-400 hover:underline">
          About ToolNest
        </Link>
        <Link href="/" className="font-medium text-indigo-700 dark:text-indigo-400 hover:underline">
          ← Back to tools
        </Link>
      </div>
    </div>
  );
}
