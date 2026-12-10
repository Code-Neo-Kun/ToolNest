import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Zap, Shield, Globe, Lock, ChevronRight, Layers } from "lucide-react";
import { TOOLS, CATEGORIES, getPopularTools } from "@/lib/tools-registry";
import { SITE_URL } from "@/lib/site-config";
import { ToolCard } from "@/components/ui/ToolCard";
import { SearchBox } from "@/components/ui/SearchBox";
import { RecentToolsRow } from "@/components/ui/RecentToolsRow";

export const metadata: Metadata = {
  title: "ToolNest — Free Browser-Only Online Tools",
  description:
    `${TOOLS.length}+ free browser-only online tools for images, PDFs, text, developers, SEO, and finance. Instant local processing — zero uploads, zero ads, no signup.`,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "ToolNest — Free Browser-Only Online Tools",
    description:
      `${TOOLS.length}+ free browser-only online tools — images, PDFs, developer utilities, SEO, finance calculators. No signup, zero server uploads.`,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "ToolNest — Free Browser-Only Online Tools",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og-image.png"],
  },
};

const HOME_FAQS = [
  {
    question: "Are my files uploaded to a server when I use ToolNest?",
    answer:
      "No. All image resizing, compression, PDF editing, formatting, and calculations run locally inside your browser using HTML5 Canvas, WebAssembly, pdf-lib, and WebCrypto. Your files never leave your device.",
  },
  {
    question: "Is ToolNest really free with no signup or watermarks?",
    answer:
      "Yes. Every tool on ToolNest is free to use with no account required, no watermark added to exported images or PDFs, and no display ads blocking your workflow.",
  },
  {
    question: "Can I resize and compress photos to an exact KB limit for forms?",
    answer:
      "Yes. Use Image Resizer for exact pixel, cm, mm, inch, or preset dimensions (such as passport or e-KYC sizes), and Image Compressor's Target KB mode to hit 20KB, 50KB, 100KB, or custom file sizes.",
  },
  {
    question: "Can I use ToolNest on mobile devices?",
    answer:
      "Yes. Every tool is responsive and works on mobile, tablet, and desktop browsers. You can also install ToolNest to your home screen as a Progressive Web App.",
  },
];

export default function HomePage() {
  const popularTools = getPopularTools();
  const newTools = TOOLS.filter((t) => t.isNew);
  const categoryCount = Object.keys(CATEGORIES).length;

  const schemas = JSON.stringify([
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Popular Free Online Tools",
      description: `${TOOLS.length}+ free browser-only online tools — no signup required`,
      numberOfItems: popularTools.length,
      itemListElement: popularTools.map((tool, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: tool.name,
        description: tool.description,
        url: `${SITE_URL}/tools/${tool.slug}`,
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: HOME_FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: schemas }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-white dark:from-slate-900 dark:via-slate-900 dark:to-slate-950 py-14 sm:py-20 border-b border-slate-100 dark:border-slate-800/80">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs sm:text-sm font-semibold text-emerald-800 dark:border-emerald-800/50 dark:bg-emerald-950/40 dark:text-emerald-300">
            <Shield className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
            <span>100% Browser-Only · Zero Server Uploads · {TOOLS.length} Free Tools</span>
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white leading-[1.1]">
            Fast, Private Online Tools.{" "}
            <span className="text-indigo-600 dark:text-indigo-400">Zero Uploads.</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Resize and compress images to exact KB limits, edit PDFs, format JSON, and run SEO or finance calculators directly inside your browser — no ads, no signups.
          </p>

          {/* Search */}
          <SearchBox
            showButton
            className="mt-8 mx-auto max-w-xl"
            placeholder={`Search ${TOOLS.length} tools (e.g. image resizer, 50kb, json, merge pdf)...`}
          />

          {/* Quick links */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-sm text-slate-600 dark:text-slate-400">
            <span className="font-medium text-slate-700 dark:text-slate-300">Popular:</span>
            {popularTools.slice(0, 5).map((tool) => (
              <Link
                key={tool.slug}
                href={`/tools/${tool.slug}`}
                className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs sm:text-sm font-medium text-slate-700 hover:border-indigo-400 hover:text-indigo-700 transition-colors dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:text-indigo-300"
              >
                {tool.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Verifiable Trust Strip */}
      <section className="border-b border-slate-200 bg-slate-50/80 dark:border-slate-800 dark:bg-slate-900/50 py-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-2.5 text-sm font-medium text-slate-700 dark:text-slate-300">
            {[
              { icon: <Lock className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />, text: "Zero file uploads to any server" },
              { icon: <Zap className="h-4 w-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />, text: "Instant local WASM & Canvas speed" },
              { icon: <Globe className="h-4 w-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />, text: "No signup, no watermarks, no ads" },
            ].map((f, i) => (
              <div key={i} className="flex items-center gap-2">
                {f.icon}
                <span>{f.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recently used tools */}
      <RecentToolsRow />

      {/* Categories — balanced 4-column desktop grid (7 categories + All Tools = 8 symmetric cards) */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                Browse by Category
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                {TOOLS.length} browser-only utilities across {categoryCount} specialized categories
              </p>
            </div>
            <Link
              href="/category"
              className="hidden sm:inline-flex items-center gap-1 text-sm font-semibold text-indigo-700 hover:text-indigo-800 dark:text-indigo-400"
            >
              All categories <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {Object.entries(CATEGORIES).map(([key, cat]) => {
              const count = TOOLS.filter((t) => t.category === key).length;
              return (
                <Link
                  key={key}
                  href={`/category/${key}`}
                  className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 sm:p-5 transition-all hover:border-indigo-400 hover:shadow-md hover:-translate-y-0.5 dark:border-slate-700 dark:bg-slate-800 dark:hover:border-indigo-500"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-2xl sm:text-3xl" aria-hidden="true">{cat.icon}</span>
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700 dark:bg-slate-700 dark:text-slate-300">
                      {count} tools
                    </span>
                  </div>
                  <div className="mt-3">
                    <h3 className="text-sm sm:text-base font-semibold text-slate-900 group-hover:text-indigo-700 dark:text-slate-100 dark:group-hover:text-indigo-400">
                      {cat.label}
                    </h3>
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
                      {cat.description}
                    </p>
                  </div>
                </Link>
              );
            })}
            <Link
              href="/all-tools"
              className="group flex flex-col justify-between rounded-xl border border-dashed border-indigo-300 bg-indigo-50/50 p-4 sm:p-5 transition-all hover:border-indigo-500 hover:bg-indigo-50 dark:border-indigo-700/60 dark:bg-indigo-950/20 dark:hover:bg-indigo-950/40"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600 text-white">
                  <Layers className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 text-xs font-semibold text-indigo-800 dark:bg-indigo-900/50 dark:text-indigo-300">
                  {TOOLS.length} total
                </span>
              </div>
              <div className="mt-3">
                <h3 className="text-sm sm:text-base font-semibold text-indigo-900 dark:text-indigo-200 flex items-center gap-1">
                  Explore All Tools <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </h3>
                <p className="mt-1 text-xs text-indigo-800/80 dark:text-indigo-300/80">
                  View the complete index across every category
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Popular Tools */}
      <section className="py-12 bg-slate-50 dark:bg-slate-900/40 border-y border-slate-100 dark:border-slate-800/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              Popular Tools
            </h2>
            <Link
              href="/all-tools"
              className="flex items-center gap-1 text-sm font-semibold text-indigo-700 hover:text-indigo-800 dark:text-indigo-400"
            >
              View all <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {popularTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </div>
      </section>

      {/* New Tools */}
      {newTools.length > 0 && (
        <section className="py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                New &amp; Updated Tools
              </h2>
              <Link
                href="/blog"
                className="flex items-center gap-1 text-sm font-semibold text-indigo-700 hover:text-indigo-800 dark:text-indigo-400"
              >
                Read guides <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {newTools.map((tool) => (
                <ToolCard key={tool.slug} tool={tool} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* How ToolNest compares */}
      <section className="py-12 bg-slate-50 dark:bg-slate-900/40 border-t border-slate-100 dark:border-slate-800/60">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              Built Different from Cloud Upload Tools
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              See how client-side execution compares against traditional upload-based utilities
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              {
                title: "Zero Server Exposure",
                desc: "Passports, tax PDFs, and API keys stay inside your device memory — never queued on remote servers.",
              },
              {
                title: "No Wait Queues or Watermarks",
                desc: "No upload progress bars, hourly task limits, or forced accounts for standard batch tasks.",
              },
              {
                title: "One Clean Workspace",
                desc: "Switch seamlessly between Image, PDF, Developer, SEO, and Finance tools in light or dark mode.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-800"
              >
                <h3 className="font-semibold text-slate-900 dark:text-white">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-3 text-xs sm:text-sm">
            {[
              { href: "/vs/iloveimg", label: "ToolNest vs iLoveIMG" },
              { href: "/vs/imresizer", label: "ToolNest vs ImResizer" },
              { href: "/vs/imageresizer", label: "ToolNest vs ImageResizer.com" },
              { href: "/vs/ilovepdf", label: "ToolNest vs iLovePDF" },
            ].map((cmp) => (
              <Link
                key={cmp.href}
                href={cmp.href}
                className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 font-medium text-slate-700 hover:border-indigo-400 hover:text-indigo-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:text-indigo-300 transition-colors"
              >
                {cmp.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Homepage FAQs */}
      <section className="py-12">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 text-center">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {HOME_FAQS.map((faq, i) => (
              <details
                key={i}
                className="group rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 overflow-hidden"
              >
                <summary className="flex cursor-pointer items-center justify-between gap-3 px-5 py-4 font-medium text-slate-900 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-700/50 list-none">
                  {faq.question}
                  <ChevronRight className="h-4 w-4 text-slate-500 dark:text-slate-400 transition-transform group-open:rotate-90 shrink-0" aria-hidden="true" />
                </summary>
                <div className="px-5 pb-4 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 bg-indigo-700 dark:bg-indigo-800">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h2 className="text-3xl font-bold text-white">
            Start Using All {TOOLS.length} Tools Free
          </h2>
          <p className="mt-3 text-indigo-50">
            No account needed. Open any tool and process files directly in your browser.
          </p>
          <Link
            href="/all-tools"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-indigo-800 hover:bg-indigo-50 transition-colors shadow-sm"
          >
            Explore All {TOOLS.length} Tools <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
