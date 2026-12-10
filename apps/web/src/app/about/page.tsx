import type { Metadata } from "next";
import Link from "next/link";
import { Globe, Heart, Coffee, Wrench, Zap, Shield, Code2 } from "lucide-react";
import { UpiCopyButton } from "@/components/ui/UpiCopyButton";
import { TOOLS, CATEGORIES } from "@/lib/tools-registry";
import { BUY_ME_A_COFFEE_URL, GITHUB_URL, LINKEDIN_URL, PORTFOLIO_URL } from "@/lib/site-config";

const IconGithub = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

const IconLinkedin = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const IconUpi = () => (
  <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
    <path
      d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const metadata: Metadata = {
  title: "About",
  description:
    "ToolNest is built by Uddhav Shrimali — fast, ad-free, browser-only online tools with zero server uploads.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About ToolNest",
    description:
      "ToolNest is built by Uddhav Shrimali — fast, ad-free, browser-only online tools with zero server uploads.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "About ToolNest" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og-image.png"],
  },
};

const stats = [
  { label: "Free Tools", value: `${TOOLS.length}` },
  { label: "Categories", value: `${Object.keys(CATEGORIES).length}` },
  { label: "Signup Required", value: "Zero" },
  { label: "Files Sent to Server", value: "None" },
];

const values = [
  {
    icon: <Zap className="h-5 w-5 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />,
    title: "Speed first",
    desc: "Tools execute immediately inside your browser without upload queues or server bottlenecks.",
  },
  {
    icon: <Shield className="h-5 w-5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />,
    title: "Privacy by default",
    desc: "All tools run client-side via Canvas, WebAssembly, pdf-lib, and WebCrypto. Your files never touch a server.",
  },
  {
    icon: <Code2 className="h-5 w-5 text-purple-600 dark:text-purple-400" aria-hidden="true" />,
    title: "Built by a developer",
    desc: "Crafted for daily reliability across image prep, PDF workflows, JSON debugging, SEO, and finance math.",
  },
  {
    icon: <Heart className="h-5 w-5 text-rose-600 dark:text-rose-400" aria-hidden="true" />,
    title: "Free and ad-free",
    desc: "No paywalls on core utilities, no watermarks, and no display ads obscuring the workspace.",
  },
];

const socialLinks = [
  { icon: <IconGithub />, label: "GitHub", href: GITHUB_URL, handle: "Code-Neo-Kun" },
  { icon: <IconLinkedin />, label: "LinkedIn", href: LINKEDIN_URL, handle: "Uddhav Shrimali" },
  { icon: <Globe className="h-4 w-4" aria-hidden="true" />, label: "Portfolio", href: PORTFOLIO_URL, handle: "My Portfolio" },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <div className="mb-14 text-center">
        <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-4xl shadow-lg select-none">
          <span role="img" aria-label="Developer">👨‍💻</span>
        </div>
        <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white">
          Hi, I&apos;m Uddhav
        </h1>
        <p className="mt-4 text-lg text-slate-600 dark:text-slate-300 max-w-xl mx-auto leading-relaxed">
          I built ToolNest because online utilities shouldn&apos;t force signups, plaster pop-up ads, or upload private documents to unknown servers.
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {socialLinks.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:border-indigo-400 hover:text-indigo-700 transition-colors dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:text-indigo-400"
            >
              {s.icon}
              {s.handle}
            </a>
          ))}
        </div>
      </div>

      <div className="mb-14 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-sm dark:border-slate-700 dark:bg-slate-800"
          >
            <div className="text-3xl font-extrabold text-indigo-600 dark:text-indigo-400">
              {s.value}
            </div>
            <div className="mt-1 text-xs font-medium text-slate-600 dark:text-slate-400">
              {s.label}
            </div>
          </div>
        ))}
      </div>

      <section className="mb-14">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-5">
          The story behind ToolNest
        </h2>
        <div className="space-y-4 text-slate-700 dark:text-slate-300 leading-relaxed">
          <p>
            Every day developers, students, and creators reach for image compressors, passport-photo resizers, JSON formatters, and PDF utilities. Too many existing sites bury simple utilities under aggressive display ads, artificial file caps, or login walls.
          </p>
          <p>
            ToolNest puts every essential utility in one clean, fast workspace where files stay inside your browser tab. No account required, no server uploads, and full dark mode support across {TOOLS.length} browser-only tools.
          </p>
        </div>
      </section>

      <section className="mb-14">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-5">
          How Client-Side Processing Works
        </h2>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800 space-y-4">
          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            Instead of sending your photos, PDFs, or tokens across the network to a backend queue, ToolNest executes operations directly on your device hardware:
          </p>
          <ul className="grid gap-3 sm:grid-cols-2 text-sm text-slate-700 dark:text-slate-300">
            <li className="rounded-xl bg-slate-50 p-3.5 dark:bg-slate-900/70">
              <strong className="block text-slate-900 dark:text-white">Image Tools</strong>
              HTML5 Canvas, binary-search quality tuning, EXIF byte stripping, and in-browser segmentation models.
            </li>
            <li className="rounded-xl bg-slate-50 p-3.5 dark:bg-slate-900/70">
              <strong className="block text-slate-900 dark:text-white">PDF Utilities</strong>
              Client-side page assembly, merging, splitting, cropping, and optimization via pdf-lib.
            </li>
            <li className="rounded-xl bg-slate-50 p-3.5 dark:bg-slate-900/70">
              <strong className="block text-slate-900 dark:text-white">Developer &amp; Security</strong>
              Pure JavaScript AST/JSON parsers, regex engines, JWT Base64Url inspection, and WebCrypto SHA hashing.
            </li>
            <li className="rounded-xl bg-slate-50 p-3.5 dark:bg-slate-900/70">
              <strong className="block text-slate-900 dark:text-white">SEO &amp; Finance</strong>
              Pixel-width Canvas measurement, XML/robots generators, and instant GST, SIP, EMI, and tax calculators.
            </li>
          </ul>
        </div>
      </section>

      <section className="mb-14">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-5">
          Explore All {Object.keys(CATEGORIES).length} Tool Suites
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {Object.entries(CATEGORIES).map(([key, cat]) => {
            const count = TOOLS.filter((t) => t.category === key).length;
            return (
              <Link
                key={key}
                href={`/category/${key}`}
                className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 hover:border-indigo-400 transition-colors dark:border-slate-700 dark:bg-slate-800"
              >
                <span className="text-2xl" aria-hidden="true">{cat.icon}</span>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-slate-900 dark:text-white">{cat.label}</span>
                    <span className="text-xs text-slate-500 dark:text-slate-400">({count})</span>
                  </div>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 line-clamp-2">{cat.description}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="mb-14">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-5">
          What ToolNest stands for
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {values.map((v) => (
            <div
              key={v.title}
              className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800"
            >
              <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-700">
                {v.icon}
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-white">{v.title}</h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{v.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Support */}
      <section className="mb-14" id="support">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200 p-8 dark:from-amber-950/20 dark:to-orange-950/20 dark:border-amber-800/40">
          <div className="relative text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-400 shadow-md">
              <Coffee className="h-7 w-7 text-slate-950" aria-hidden="true" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              Support ToolNest
            </h2>
            <p className="mt-3 text-slate-700 dark:text-slate-300 max-w-md mx-auto">
              ToolNest is free and ad-free. Voluntary support helps cover hosting, domains, and building more open tools.
            </p>
          </div>

          <div className="relative mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-amber-200 bg-white/90 p-5 dark:bg-slate-800/80 dark:border-amber-700/40">
              <div className="flex items-center gap-2 mb-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300">
                  <IconUpi />
                </div>
                <span className="font-semibold text-slate-900 dark:text-slate-100">Pay via UPI</span>
                <span className="ml-auto text-xs rounded-full bg-green-100 text-green-800 px-2 py-0.5 font-medium dark:bg-green-900/40 dark:text-green-300">
                  India
                </span>
              </div>
              <div className="space-y-2">
                {[
                  { label: "PhonePe / Any UPI", id: "9023314594@ptyes" },
                  { label: "GPay / Paytm", id: "9023314594@ybl" },
                ].map((upi) => (
                  <div key={upi.id} className="flex items-center justify-between rounded-xl bg-slate-50 dark:bg-slate-900 px-3 py-2.5 gap-2">
                    <div>
                      <p className="text-xs text-slate-600 dark:text-slate-400">{upi.label}</p>
                      <p className="font-mono text-sm font-semibold text-slate-900 dark:text-slate-100">{upi.id}</p>
                    </div>
                    <UpiCopyButton upiId={upi.id} />
                  </div>
                ))}
              </div>
              <p className="mt-3 text-xs text-slate-600 dark:text-slate-400 text-center">
                <Link href="/support" className="font-semibold text-indigo-700 dark:text-indigo-400 hover:underline">
                  View QR scanner on Support page →
                </Link>
              </p>
            </div>

            <div className="rounded-2xl border border-amber-200 bg-white/90 p-5 flex flex-col items-center justify-center text-center dark:bg-slate-800/80 dark:border-amber-700/40">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400 mb-3">
                <Coffee className="h-5 w-5 text-slate-950" aria-hidden="true" />
              </div>
              <p className="font-semibold text-slate-900 dark:text-slate-100 mb-1">Buy Me a Coffee</p>
              <p className="text-xs text-slate-600 dark:text-slate-400 mb-4">
                International cards &amp; PayPal
              </p>
              <a
                href={BUY_ME_A_COFFEE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-5 py-2.5 text-sm font-bold text-slate-950 shadow hover:bg-amber-300 transition-all"
              >
                <Coffee className="h-4 w-4" aria-hidden="true" /> Support me
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-8 text-center dark:border-slate-700 dark:bg-slate-800">
        <Wrench className="mx-auto h-8 w-8 text-indigo-600 dark:text-indigo-400 mb-3" aria-hidden="true" />
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">
          Got a tool idea or found a bug?
        </h2>
        <p className="mt-2 text-slate-600 dark:text-slate-400 text-sm">
          Open an issue on GitHub or connect on LinkedIn.
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-medium text-slate-800 hover:border-indigo-400 hover:text-indigo-700 transition-colors dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            <IconGithub /> Open an issue
          </a>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-medium text-slate-800 hover:border-indigo-400 hover:text-indigo-700 transition-colors dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            <IconLinkedin /> Connect on LinkedIn
          </a>
          <Link
            href="/all-tools"
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-indigo-700 transition-colors"
          >
            <Wrench className="h-4 w-4" aria-hidden="true" /> Explore all tools
          </Link>
        </div>
      </section>
    </div>
  );
}
