import type { Metadata } from "next";
import Link from "next/link";
import { Coffee, ShieldCheck, Sparkles, ArrowLeft, CheckCircle2, QrCode } from "lucide-react";
import { UpiCopyButton } from "@/components/ui/UpiCopyButton";
import { BUY_ME_A_COFFEE_URL } from "@/lib/site-config";

export const metadata: Metadata = {
  title: { absolute: "Support ToolNest — Keep It Free Forever" },
  description:
    "ToolNest is 100% free and client-side with zero ads or forced signups. Support the project via UPI or Buy Me a Coffee.",
  alternates: { canonical: "/support" },
};

const IconUpi = () => (
  <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
    <path
      d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default function SupportPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 mb-8"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to Home
      </Link>

      {/* Gradient Banner */}
      <div className="relative overflow-hidden rounded-3xl border border-indigo-500/20 bg-gradient-to-br from-indigo-950 via-slate-900 to-purple-950 p-8 sm:p-12 text-white shadow-xl mb-10">
        <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-indigo-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-purple-500/20 blur-3xl" />
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-amber-400/15 px-3.5 py-1 text-xs font-semibold text-amber-300 border border-amber-400/30 mb-4">
            <Sparkles className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" /> Support ToolNest
          </div>
          <h1 className="text-3xl font-extrabold sm:text-5xl text-white tracking-tight leading-tight">
            Help Keep ToolNest Fast, Free &amp; Private
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-200 leading-relaxed">
            Zero ads, zero data tracking, zero server uploads. Voluntary support directly covers domain, hosting, and building new browser-only tools.
          </p>
        </div>
      </div>

      {/* Payment Options Grid */}
      <div className="grid gap-8 md:grid-cols-2 mb-12">
        {/* UPI Card */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300">
                  <IconUpi />
                </div>
                <div>
                  <h2 className="font-bold text-slate-900 dark:text-white">Pay via Instant UPI</h2>
                  <p className="text-xs text-slate-600 dark:text-slate-400">Scan QR Code or Copy UPI ID</p>
                </div>
              </div>
              <span className="rounded-full bg-emerald-100 text-emerald-800 px-2.5 py-0.5 text-xs font-semibold dark:bg-emerald-900/40 dark:text-emerald-300">
                India
              </span>
            </div>

            <div className="my-5 rounded-2xl border border-indigo-100 bg-indigo-50/40 p-4 text-center dark:border-indigo-900/40 dark:bg-indigo-950/20">
              <div className="mx-auto max-w-[200px] overflow-hidden rounded-xl border border-slate-200 bg-white p-2 shadow-sm dark:border-slate-700 dark:bg-slate-900">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/receive_money_image.png"
                  alt="UPI Payment QR Code for ToolNest"
                  width={200}
                  height={200}
                  className="h-auto w-full object-contain rounded-lg"
                />
              </div>
              <p className="mt-2.5 text-xs font-medium text-slate-700 dark:text-slate-300 flex items-center justify-center gap-1.5">
                <QrCode className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
                Scan with PhonePe, GPay, Paytm, or BHIM
              </p>
            </div>

            <div className="space-y-3 my-4">
              {[
                { app: "PhonePe / Any UPI App", id: "9023314594@ptyes" },
                { app: "Google Pay / Paytm", id: "9023314594@ybl" },
              ].map((upi) => (
                <div
                  key={upi.id}
                  className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-900"
                >
                  <div>
                    <span className="block text-xs font-medium text-slate-600 dark:text-slate-400">{upi.app}</span>
                    <span className="font-mono text-sm font-bold text-slate-900 dark:text-slate-100">{upi.id}</span>
                  </div>
                  <UpiCopyButton upiId={upi.id} />
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl bg-indigo-50/70 p-3.5 dark:bg-indigo-950/30 text-xs text-indigo-800 dark:text-indigo-200 flex items-start gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-400 mt-0.5" aria-hidden="true" />
            <span>Scan the QR code with any UPI app or copy an ID above.</span>
          </div>
        </div>

        {/* Buy Me A Coffee (Global) */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300">
                  <Coffee className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-bold text-slate-900 dark:text-white">Buy Me a Coffee</h2>
                  <p className="text-xs text-slate-600 dark:text-slate-400">Cards, PayPal, Apple Pay</p>
                </div>
              </div>
              <span className="rounded-full bg-blue-100 text-blue-800 px-2.5 py-0.5 text-xs font-semibold dark:bg-blue-900/40 dark:text-blue-300">
                Global
              </span>
            </div>

            <p className="text-sm text-slate-700 dark:text-slate-300 my-4 leading-relaxed">
              Support ToolNest internationally starting from $3. Quick checkout via card or PayPal without creating an account.
            </p>
          </div>

          <div className="mt-6">
            <a
              href={BUY_ME_A_COFFEE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-amber-400 px-5 py-3 font-bold text-slate-950 shadow hover:bg-amber-300 active:scale-[0.98] transition-all"
            >
              <Coffee className="h-5 w-5 text-slate-950" aria-hidden="true" />
              Support on Buy Me a Coffee
            </a>
          </div>
        </div>
      </div>

      {/* What Support Covers + Free Ways to Help */}
      <section className="grid gap-6 md:grid-cols-2 mb-10">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-800">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-3">
            Where Voluntary Support Goes
          </h2>
          <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400 mt-0.5" aria-hidden="true" />
              <span>Domain registration, CDN bandwidth, and reliable static hosting without banner ads.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400 mt-0.5" aria-hidden="true" />
              <span>Ongoing browser compatibility testing across desktop and mobile formats.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400 mt-0.5" aria-hidden="true" />
              <span>Building new zero-upload utilities for developers, PDFs, images, and finance.</span>
            </li>
          </ul>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-800">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-3">
            Free Ways to Help ToolNest Grow
          </h2>
          <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
            <li>• Bookmark ToolNest or share a helpful tool page with teammates and classmates.</li>
            <li>• Mention specific workflow bugs or feature requests on GitHub.</li>
            <li>• Explore our{" "}
              <Link href="/blog" className="font-semibold text-indigo-700 dark:text-indigo-400 hover:underline">
                guides &amp; tutorials
              </Link>{" "}
              or try{" "}
              <Link href="/all-tools" className="font-semibold text-indigo-700 dark:text-indigo-400 hover:underline">
                all 70+ browser tools
              </Link>
              .
            </li>
          </ul>
        </div>
      </section>

      {/* Guarantee */}
      <section className="rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-700 dark:bg-slate-900 text-center">
        <ShieldCheck className="mx-auto h-8 w-8 text-emerald-600 dark:text-emerald-400 mb-3" aria-hidden="true" />
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">Free Forever Pledge</h3>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
          Core ToolNest utilities will never be locked behind paywalls or forced signups. Thank you for supporting independent privacy-first software.
        </p>
      </section>
    </div>
  );
}
