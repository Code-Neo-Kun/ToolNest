import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL, SITE_NAME, CONTACT_EMAIL } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "ToolNest privacy policy. All tools run locally in your browser with zero file uploads and zero ads.",
  alternates: { canonical: "/privacy" },
  openGraph: {
    title: "Privacy Policy | ToolNest",
    description:
      "ToolNest privacy policy. All tools run locally in your browser with zero file uploads and zero ads.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "ToolNest Privacy Policy" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og-image.png"],
  },
  robots: { index: true, follow: true },
};

const LAST_UPDATED = "August 10, 2026";

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <div className="mb-10">
        <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white">
          Privacy Policy
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Last updated: {LAST_UPDATED}
        </p>
        <div className="mt-4 rounded-xl bg-emerald-50 border border-emerald-200 px-5 py-4 text-sm text-emerald-900 dark:bg-emerald-950/30 dark:border-emerald-800/40 dark:text-emerald-200">
          <strong>Short version:</strong> All tools run locally in your browser. We do not upload, store, or inspect your files, and we do not serve third-party display ads.
        </div>
      </div>

      <div className="space-y-8 text-slate-700 dark:text-slate-300 leading-relaxed">
        <section>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
            1. Who we are
          </h2>
          <p>
            {SITE_NAME} (
            <a href={SITE_URL} className="text-indigo-700 dark:text-indigo-400 hover:underline">
              {SITE_URL}
            </a>
            ) is a client-side utility suite built by Uddhav Shrimali. Questions? Contact{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-indigo-700 dark:text-indigo-400 hover:underline">
              {CONTACT_EMAIL}
            </a>
            .
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
            2. Data handling
          </h2>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>Files you resize, compress, crop, or edit stay exclusively in browser memory.</li>
            <li>Text, JSON, tokens, and generated passwords are processed locally and never transmitted.</li>
            <li>No user accounts or signups exist.</li>
            <li>Basic anonymized page-view telemetry is collected via Vercel Analytics &amp; Google Analytics to understand tool usage and reliability.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
            3. Local browser storage
          </h2>
          <p>
            ToolNest stores non-personal preferences locally in your browser&apos;s{" "}
            <code>localStorage</code> (such as your dark/light theme choice and recently used tool shortcuts). This never leaves your device.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
            4. Third-party infrastructure
          </h2>
          <div className="space-y-3">
            {[
              { name: "Vercel", purpose: "Static hosting, edge CDN & privacy-friendly web analytics", link: "https://vercel.com/legal/privacy-policy" },
              { name: "Google Analytics", purpose: "Aggregated traffic analytics", link: "https://policies.google.com/privacy" },
              { name: "Buy Me a Coffee", purpose: "Optional voluntary support", link: "https://www.buymeacoffee.com/privacy-policy" },
            ].map((s) => (
              <div
                key={s.name}
                className="flex items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-700 dark:bg-slate-800"
              >
                <div className="flex-1">
                  <span className="font-medium text-slate-900 dark:text-slate-100">{s.name}</span>
                  <span className="text-slate-600 dark:text-slate-400"> — {s.purpose}</span>
                </div>
                <a
                  href={s.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-medium text-indigo-700 dark:text-indigo-400 hover:underline shrink-0"
                >
                  Privacy policy
                </a>
              </div>
            ))}
          </div>
        </section>
        <section>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
            5. How to verify zero uploads yourself
          </h2>
          <p className="mb-3">
            You do not have to take our privacy promise on trust alone. Any browser lets you verify ToolNest&apos;s client-side execution in under ten seconds:
          </p>
          <ol className="list-decimal pl-5 space-y-1.5 text-sm sm:text-base">
            <li>Open your browser Developer Tools (<code>F12</code> or <code>Cmd+Option+I</code>) and switch to the <strong>Network</strong> tab.</li>
            <li>Clear existing requests, then drop an image, PDF, or JSON payload into any ToolNest utility.</li>
            <li>Confirm that zero file upload or form-data payload requests leave your machine during processing or download.</li>
          </ol>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
            6. Summary of data scopes
          </h2>
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
                  <th className="p-3 font-semibold text-slate-900 dark:text-white">Category</th>
                  <th className="p-3 font-semibold text-slate-900 dark:text-white">Where it lives</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                <tr>
                  <td className="p-3 font-medium text-slate-900 dark:text-slate-100">Uploaded images, PDFs, JSON, JWTs, taxes</td>
                  <td className="p-3 text-slate-600 dark:text-slate-300">Browser RAM only — wiped on tab close</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-slate-900 dark:text-slate-100">Dark mode &amp; recent shortcuts</td>
                  <td className="p-3 text-slate-600 dark:text-slate-300">Browser localStorage — clears anytime</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-slate-900 dark:text-slate-100">Aggregated route telemetry</td>
                  <td className="p-3 text-slate-600 dark:text-slate-300">Vercel / Google Analytics page hits only</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </div>

      <div className="mt-10 pt-6 border-t border-slate-200 dark:border-slate-700 flex flex-wrap gap-4 text-sm">
        <Link href="/terms" className="font-medium text-indigo-700 dark:text-indigo-400 hover:underline">
          Terms of Service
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
