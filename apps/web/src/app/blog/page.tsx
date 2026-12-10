import type { Metadata } from "next";
import Link from "next/link";
import { BLOG_POSTS } from "@/lib/blog-data";
import { CATEGORIES, TOOLS } from "@/lib/tools-registry";
import { SITE_URL } from "@/lib/site-config";
import { BookOpen, Calendar, Clock, ArrowRight, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Blog & Technical Guides",
  description:
    "Practical guides on browser-based image optimization, client-side PDF workflows, JWT security, regex patterns, SEO, and Indian finance calculators by ToolNest.",
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "ToolNest Blog & Technical Guides",
    description:
      "Practical guides on image optimization, client-side privacy, developer tools, SEO, and finance calculations.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "ToolNest Blog" }],
  },
};

export default function BlogIndexPage() {
  const collectionSchema = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "ToolNest Guides & Tutorials",
    url: `${SITE_URL}/blog`,
    description:
      "Actionable tutorials on browser-only image optimization, PDF processing, security, developer workflows, and finance math.",
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: collectionSchema }}
      />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300">
            <BookOpen className="h-6 w-6" aria-hidden="true" />
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl tracking-tight">
            ToolNest Guides &amp; Tutorials
          </h1>
          <p className="mt-3 text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
            {BLOG_POSTS.length} practical step-by-step guides covering photo compression to exact KB limits, zero-upload PDF workflows, JWT security, regex testing, SEO, and personal finance calculations.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {Object.entries(CATEGORIES).map(([key, cat]) => (
              <Link
                key={key}
                href={`/category/${key}`}
                className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-indigo-400 hover:text-indigo-700 transition-colors dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:text-indigo-400"
              >
                {cat.icon} {cat.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.slug}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800 hover:border-indigo-300 dark:hover:border-indigo-500/50 transition-all duration-200"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400 mb-3">
                  <Link
                    href={`/category/${post.categorySlug}`}
                    className="rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700 hover:bg-indigo-100 dark:bg-indigo-950/50 dark:text-indigo-300"
                  >
                    {post.category}
                  </Link>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" /> {post.readTime}
                  </span>
                </div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors line-clamp-2">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h2>
                <p className="mt-3 text-sm text-slate-600 dark:text-slate-400 line-clamp-3 leading-relaxed">
                  {post.description}
                </p>
              </div>

              <div className="mt-6 border-t border-slate-100 dark:border-slate-700/60 pt-4 flex items-center justify-between">
                <span className="flex items-center gap-1 text-xs text-slate-600 dark:text-slate-400">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" /> {post.date}
                </span>
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-bold text-indigo-700 dark:text-indigo-400 hover:gap-2 transition-all"
                >
                  Read Guide <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <section className="mt-14 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-400">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" /> Ready to apply these guides?
            </div>
            <h2 className="mt-1 text-xl font-bold text-slate-900 dark:text-white">
              Try All {TOOLS.length} Client-Side Tools Free
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
              Every walkthrough pairs directly with fast, private browser utilities—zero account walls, zero file uploads, zero ads.
            </p>
          </div>
          <Link
            href="/all-tools"
            className="shrink-0 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700 transition-colors shadow-sm"
          >
            Browse All {TOOLS.length} Tools <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </section>
      </div>
    </>
  );
}
