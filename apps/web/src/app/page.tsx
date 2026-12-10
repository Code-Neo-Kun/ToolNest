import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clock,
  Code2,
  FileText,
  Globe,
  Image as ImageIcon,
  IndianRupee,
  Layers,
  Lock,
  Shield,
  Sparkles,
  Zap,
} from "lucide-react";
import { TOOLS, CATEGORIES, getPopularTools } from "@/lib/tools-registry";
import { BLOG_POSTS } from "@/lib/blog-data";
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

const QUICK_WORKFLOWS = [
  {
    href: "/tools/image-resizer",
    title: "Exam & Passport Photos",
    subtitle: "Resize in px, cm, mm & hit exact 20KB–50KB caps",
    badge: "Image Suite",
    icon: ImageIcon,
  },
  {
    href: "/tools/pdf-merge",
    title: "PDF Merge & Compress",
    subtitle: "Combine bank PDFs, reorder pages & shrink locally",
    badge: "PDF Suite",
    icon: FileText,
  },
  {
    href: "/tools/jwt-decoder",
    title: "JSON, JWT & Regex",
    subtitle: "Inspect API payloads & tokens without server logs",
    badge: "Developer",
    icon: Code2,
  },
  {
    href: "/tools/income-tax-calculator",
    title: "India Tax, GST & SIP",
    subtitle: "Compare Old vs New regime & wealth compounding",
    badge: "Finance",
    icon: IndianRupee,
  },
];

const USE_CASE_BUNDLES = [
  {
    title: "Government Portal & Form Photos",
    desc: "Resize passport portraits, trim signatures cleanly, strip EXIF GPS tags, and hit exact 20 KB or 50 KB JPEG limits.",
    links: [
      { href: "/tools/image-resizer", label: "Image Resizer" },
      { href: "/tools/image-compressor", label: "Target KB Compressor" },
      { href: "/tools/exif-viewer", label: "EXIF Remover" },
    ],
  },
  {
    title: "Confidential PDF Document Prep",
    desc: "Prepare tax filings, resumes, and contracts privately with browser-only merging, page removal, rotation, and compression.",
    links: [
      { href: "/tools/pdf-merge", label: "Merge PDF" },
      { href: "/tools/pdf-compressor", label: "Compress PDF" },
      { href: "/tools/pdf-split", label: "Split PDF" },
    ],
  },
  {
    title: "Web Developer & Technical SEO Kit",
    desc: "Pretty-print JSON, decode bearer JWTs offline, debug regex groups, build sitemaps, and preview social Open Graph cards.",
    links: [
      { href: "/tools/json-formatter", label: "JSON Formatter" },
      { href: "/tools/regex-tester", label: "Regex Tester" },
      { href: "/tools/sitemap-generator", label: "Sitemap Generator" },
    ],
  },
  {
    title: "Indian Personal & Business Finance",
    desc: "Calculate inclusive/exclusive GST invoices, compare Old vs New Income Tax slabs, break down CTC salary, and model SIP growth.",
    links: [
      { href: "/tools/gst-calculator", label: "GST Calculator" },
      { href: "/tools/salary-calculator", label: "Salary / CTC" },
      { href: "/tools/sip-calculator", label: "SIP Calculator" },
    ],
  },
];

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
    question: "Can I process multiple images at once without upload caps?",
    answer:
      "Yes. Batch Image Compressor handles multiple JPG, PNG, and WebP photos simultaneously inside your browser and packages all compressed outputs into a single ZIP download.",
  },
  {
    question: "How can I verify that nothing is sent to a remote server?",
    answer:
      "Open your browser Developer Tools (F12), switch to the Network tab, and run any resize, compress, PDF merge, or JWT decode operation. You will see zero file or input payload uploads leave your browser.",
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
  const featuredPosts = BLOG_POSTS.slice(0, 3);
  const categoryCount = Object.keys(CATEGORIES).length;

  const schemas = JSON.stringify([
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: "ToolNest",
      url: SITE_URL,
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Any (Web Browser)",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      description: `${TOOLS.length}+ free browser-only online tools for images, PDFs, developer debugging, SEO, and finance calculations.`,
    },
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

      {/* Recreated Split Hero + Instant Task Launchpad */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-white dark:from-slate-900 dark:via-slate-900 dark:to-slate-950 py-12 sm:py-16 lg:py-20 border-b border-slate-200/80 dark:border-slate-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7 text-center lg:text-left">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs sm:text-sm font-semibold text-emerald-800 dark:border-emerald-800/50 dark:bg-emerald-950/40 dark:text-emerald-300">
                <Shield className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                <span>100% Browser-Only · Zero Server Uploads · {TOOLS.length} Free Tools</span>
              </div>

              <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl xl:text-6xl dark:text-white leading-[1.08]">
                Fast, Private Online Tools.{" "}
                <span className="text-indigo-600 dark:text-indigo-400">Zero Uploads.</span>
              </h1>

              <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Resize and compress photos to exact KB caps, edit private PDFs, format JSON and JWTs, verify SEO metadata, and run finance calculators directly inside your browser — no ads, no queues, no signups.
              </p>

              <SearchBox
                showButton
                className="mt-7 mx-auto lg:mx-0 max-w-xl"
                placeholder={`Search ${TOOLS.length} tools (e.g. image resizer, 50kb, json, merge pdf)...`}
              />

              <div className="mt-5 flex flex-wrap items-center justify-center lg:justify-start gap-2 text-sm text-slate-600 dark:text-slate-400">
                <span className="font-medium text-slate-700 dark:text-slate-300">Popular:</span>
                {popularTools.slice(0, 6).map((tool) => (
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

            {/* Quick-Launch Workflow Bento Panel */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/90">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3.5 mb-4 dark:border-slate-800">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
                    <h2 className="text-sm font-bold uppercase tracking-wide text-slate-900 dark:text-white">
                      Quick Launch by Task
                    </h2>
                  </div>
                  <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">
                    Local Execution
                  </span>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                  {QUICK_WORKFLOWS.map((wf) => {
                    const Icon = wf.icon;
                    return (
                      <Link
                        key={wf.href}
                        href={wf.href}
                        className="group flex items-start gap-3.5 rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 transition-all hover:border-indigo-400 hover:bg-white hover:shadow-sm dark:border-slate-800 dark:bg-slate-800/50 dark:hover:border-indigo-500 dark:hover:bg-slate-800"
                      >
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-semibold text-slate-900 group-hover:text-indigo-700 dark:text-white dark:group-hover:text-indigo-300">
                              {wf.title}
                            </span>
                            <span className="shrink-0 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                              {wf.badge}
                            </span>
                          </div>
                          <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400 line-clamp-1">
                            {wf.subtitle}
                          </p>
                        </div>
                        <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-indigo-600 dark:group-hover:text-indigo-400" aria-hidden="true" />
                      </Link>
                    );
                  })}
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3.5 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-400">
                  <span>{TOOLS.length} browser tools · {categoryCount} suites</span>
                  <Link href="/all-tools" className="font-semibold text-indigo-700 hover:underline dark:text-indigo-400">
                    Open complete index →
                  </Link>
                </div>
              </div>
            </div>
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

      {/* Categories — 4-column balanced grid */}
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
            <div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                Popular Tools
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Most-used utilities for daily document prep, image optimization, and debugging
              </p>
            </div>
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

      {/* Real-World Use-Case Bundles */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 max-w-2xl">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              Built for Complete Daily Workflows
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
              Jump directly into multi-step tasks without bouncing across ad-heavy websites.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {USE_CASE_BUNDLES.map((bundle) => (
              <div
                key={bundle.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-800 flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    {bundle.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {bundle.desc}
                  </p>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {bundle.links.map((lnk) => (
                    <Link
                      key={lnk.href}
                      href={lnk.href}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-indigo-400 hover:text-indigo-700 transition-colors dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:text-indigo-300"
                    >
                      {lnk.label} <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* New Tools */}
      {newTools.length > 0 && (
        <section className="py-12 bg-slate-50 dark:bg-slate-900/40 border-y border-slate-100 dark:border-slate-800/60">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                  New &amp; Updated Tools
                </h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  Recently added developer, SEO, PDF, and personal finance tools
                </p>
              </div>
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

      {/* How ToolNest Works + Privacy Architecture */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 dark:border-slate-800 dark:bg-slate-900/70">
            <div className="max-w-2xl mb-8">
              <span className="text-xs font-semibold uppercase tracking-wide text-indigo-700 dark:text-indigo-400">
                Client-Side Architecture
              </span>
              <h2 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
                How Browser-Only Processing Works in 3 Steps
              </h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Traditional tool sites force you to upload documents across the internet. ToolNest downloads lightweight open web code once and processes files inside your own browser memory.
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {[
                {
                  step: "01",
                  title: "Open Any Utility",
                  desc: "Pick any of the 70+ image, PDF, developer, SEO, or finance tools—zero registration or cookie paywalls.",
                },
                {
                  step: "02",
                  title: "Drop Files or Paste Locally",
                  desc: "HTML5 Canvas, pdf-lib, WebCrypto, and client-side WASM transform inputs directly inside your browser tab.",
                },
                {
                  step: "03",
                  title: "Export Immediately",
                  desc: "Download clean images, ZIP archives, merged PDFs, or formatted snippets instantly with zero watermarks.",
                },
              ].map((item) => (
                <div key={item.step} className="rounded-2xl border border-slate-100 bg-slate-50/80 p-5 dark:border-slate-800 dark:bg-slate-800/60">
                  <span className="inline-block rounded-md bg-indigo-600 px-2.5 py-0.5 text-xs font-bold text-white">
                    Step {item.step}
                  </span>
                  <h3 className="mt-3 text-base font-bold text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Latest Guides & Tutorials */}
      <section className="py-12 bg-slate-50 dark:bg-slate-900/40 border-y border-slate-100 dark:border-slate-800/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                  Practical Guides &amp; Tutorials
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Step-by-step walkthroughs for exact-KB photos, private PDFs, and finance math
                </p>
              </div>
            </div>
            <Link
              href="/blog"
              className="hidden sm:inline-flex items-center gap-1 text-sm font-semibold text-indigo-700 hover:text-indigo-800 dark:text-indigo-400"
            >
              All {BLOG_POSTS.length} guides <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {featuredPosts.map((post) => (
              <article
                key={post.slug}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:border-indigo-300 transition-colors dark:border-slate-700 dark:bg-slate-800"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400 mb-3">
                    <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 font-semibold text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-300">
                      {post.category}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" /> {post.readTime}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400 line-clamp-2">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 line-clamp-3 leading-relaxed">
                    {post.description}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between text-xs">
                  <span className="flex items-center gap-1 text-slate-500 dark:text-slate-400">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" /> {post.date}
                  </span>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="font-semibold text-indigo-700 dark:text-indigo-400 hover:underline inline-flex items-center gap-1"
                  >
                    Read guide <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How ToolNest compares */}
      <section className="py-12">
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
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400 mb-2">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" /> Verified Architecture
                </div>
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
              { href: "/vs/tinypng", label: "ToolNest vs TinyPNG" },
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
      <section className="py-12 bg-slate-50 dark:bg-slate-900/40 border-t border-slate-100 dark:border-slate-800/60">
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
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/all-tools"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-indigo-800 hover:bg-indigo-50 transition-colors shadow-sm"
            >
              Explore All {TOOLS.length} Tools <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 rounded-xl border border-indigo-400 bg-indigo-600/40 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-600 transition-colors"
            >
              Read How-To Guides
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
