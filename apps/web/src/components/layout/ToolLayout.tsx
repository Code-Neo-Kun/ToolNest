import Link from "next/link";
import { ChevronRight, ArrowRight, ShieldCheck } from "lucide-react";
import {
  type ToolDefinition,
  type ToolCategory,
  CATEGORIES,
  getRelatedTools,
} from "@/lib/tools-registry";
import { TOOL_SEO } from "@/lib/tool-seo-data";
import { BLOG_POSTS } from "@/lib/blog-data";
import { SITE_URL, SITE_NAME } from "@/lib/site-config";
import { ToolCard } from "@/components/ui/ToolCard";
import { RecentToolTracker } from "@/components/ui/RecentToolTracker";
import { EmbedModal } from "@/components/ui/EmbedModal";
import { cn } from "@/lib/utils";

const CATEGORY_BADGE_COLORS: Record<ToolCategory, string> = {
  image:
    "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/30 dark:text-blue-300 dark:border-blue-700/50",
  text:
    "bg-green-50 text-green-700 border-green-200 dark:bg-green-900/30 dark:text-green-300 dark:border-green-700/50",
  developer:
    "bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-900/30 dark:text-purple-300 dark:border-purple-700/50",
  seo:
    "bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-900/30 dark:text-orange-300 dark:border-orange-700/50",
  utility:
    "bg-teal-50 text-teal-700 border-teal-200 dark:bg-teal-900/30 dark:text-teal-300 dark:border-teal-700/50",
  finance:
    "bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-900/30 dark:text-amber-300 dark:border-amber-700/50",
  pdf:
    "bg-red-50 text-red-700 border-red-200 dark:bg-red-900/30 dark:text-red-300 dark:border-red-700/50",
};

interface FAQItem {
  question: string;
  answer: string;
}

interface ToolLayoutProps {
  tool: ToolDefinition;
  children: React.ReactNode;
  howToUse?: string[];
  faqs?: FAQItem[];
  whyUse?: string;
  className?: string;
}

export function ToolLayout({
  tool,
  children,
  howToUse: howToUseProp,
  faqs: faqsProp,
  whyUse: whyUseProp,
  className,
}: ToolLayoutProps) {
  const category = CATEGORIES[tool.category];
  const relatedTools = getRelatedTools(tool, 4);

  const relatedGuides = BLOG_POSTS.filter(
    (p) =>
      p.relatedToolSlug === tool.slug ||
      p.secondaryToolSlugs?.includes(tool.slug) ||
      p.categorySlug === tool.category,
  ).slice(0, 2);

  const comparisonLink =
    tool.slug === "image-compressor" || tool.slug === "batch-image-compressor"
      ? { href: "/vs/tinypng", label: "Compare: ToolNest vs TinyPNG" }
      : tool.category === "image"
        ? { href: "/vs/iloveimg", label: "Compare: ToolNest vs iLoveIMG" }
        : tool.category === "pdf"
          ? { href: "/vs/ilovepdf", label: "Compare: ToolNest vs iLovePDF" }
          : null;

  const seo = TOOL_SEO[tool.slug];
  const howToUse = howToUseProp ?? seo?.howToUse;
  const faqs = faqsProp ?? seo?.faqs;
  const whyUse = whyUseProp ?? seo?.whyUse;
  const h2 = seo?.h2 ?? `Free Online ${tool.name}`;
  const intro = seo?.intro ?? tool.description;

  const faqSchema = faqs
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      }
    : null;

  const howToSchema =
    howToUse && howToUse.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: `How to use ${tool.name}`,
          description: tool.description,
          step: howToUse.map((step, i) => ({
            "@type": "HowToStep",
            position: i + 1,
            text: step,
          })),
        }
      : null;

  const webAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: tool.name,
    description: tool.description,
    url: `${SITE_URL}/tools/${tool.slug}`,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any",
    browserRequirements: "Requires JavaScript",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    provider: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: category.label,
        item: `${SITE_URL}/category/${tool.category}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: tool.name,
        item: `${SITE_URL}/tools/${tool.slug}`,
      },
    ],
  };

  const schemas: object[] = [webAppSchema, breadcrumbSchema];
  if (howToSchema) schemas.push(howToSchema);
  if (faqSchema) schemas.push(faqSchema);

  return (
    <>
      <RecentToolTracker slug={tool.slug} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }}
      />

      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex flex-wrap items-center gap-1.5 text-sm text-slate-600 dark:text-slate-400"
        >
          <Link
            href="/"
            className="hover:text-indigo-600 dark:hover:text-indigo-400"
          >
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <Link
            href={`/category/${tool.category}`}
            className="hover:text-indigo-600 dark:hover:text-indigo-400"
          >
            {category.label}
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="font-medium text-slate-900 dark:text-slate-100">
            {tool.name}
          </span>
        </nav>

        {/* Title */}
        <div className="mb-8">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="text-3xl" role="img" aria-label={tool.name}>
                {tool.icon}
              </span>
              <span
                className={cn(
                  "rounded-full border px-2.5 py-0.5 text-xs font-medium",
                  CATEGORY_BADGE_COLORS[tool.category],
                )}
              >
                {category.icon} {category.label}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-xs font-medium text-emerald-800 dark:bg-emerald-950/40 dark:border-emerald-800/50 dark:text-emerald-300">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" /> Runs locally in browser
              </span>
            </div>
            <EmbedModal toolSlug={tool.slug} toolName={tool.name} />
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            {tool.name}
          </h1>
          <p className="mt-2 text-lg text-slate-600 dark:text-slate-400">
            {tool.description}
          </p>
        </div>

        {/* Tool Workspace */}
        <div
          className={cn(
            "rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800",
            className,
          )}
        >
          {children}
        </div>

        {/* What's next */}
        {relatedTools.length > 0 && (
          <div className="mt-6 rounded-xl border border-indigo-200/70 bg-indigo-50/70 px-5 py-4 dark:border-indigo-900/40 dark:bg-indigo-950/20">
            <p className="text-xs font-semibold uppercase tracking-wide text-indigo-700 dark:text-indigo-300 mb-3">
              What&apos;s next?
            </p>
            <div className="flex flex-wrap gap-2">
              {relatedTools.slice(0, 3).map((t) => (
                <Link
                  key={t.slug}
                  href={`/tools/${t.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-800 hover:border-indigo-400 hover:text-indigo-700 transition-colors dark:bg-slate-800 dark:border-indigo-800 dark:text-slate-200 dark:hover:text-indigo-300"
                >
                  <span className="text-base leading-none" aria-hidden="true">{t.icon}</span>
                  {t.name}
                  <ArrowRight className="h-3 w-3 text-slate-500 dark:text-slate-400" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* How to use */}
        {howToUse && howToUse.length > 0 && (
          <section className="mt-10" aria-label="How to use">
            <div className="mb-6 rounded-xl border border-slate-200 bg-slate-50 px-5 py-5 dark:border-slate-700/60 dark:bg-slate-800/40">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                {h2}
              </h2>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {intro}
              </p>
              {whyUse && (
                <p className="mt-3 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {whyUse}
                </p>
              )}
            </div>

            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
              How to Use
            </h3>
            <ol className="space-y-3">
              {howToUse.map((step, i) => (
                <li key={i} className="flex gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-sm font-semibold text-indigo-800 dark:bg-indigo-900/40 dark:text-indigo-300">
                    {i + 1}
                  </span>
                  <span className="text-slate-700 dark:text-slate-300 pt-0.5">
                    {step}
                  </span>
                </li>
              ))}
            </ol>
          </section>
        )}

        {/* FAQs */}
        {faqs && faqs.length > 0 && (
          <section className="mt-10">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
              Frequently Asked Questions
            </h2>
            <div className="space-y-3">
              {faqs.map((faq, i) => (
                <details
                  key={i}
                  className="group rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden"
                >
                  <summary className="flex cursor-pointer items-center justify-between gap-3 px-5 py-4 font-medium text-slate-900 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-700/50 list-none">
                    {faq.question}
                    <ChevronRight className="h-4 w-4 text-slate-500 dark:text-slate-400 transition-transform group-open:rotate-90 shrink-0" aria-hidden="true" />
                  </summary>
                  <div className="px-5 pb-4 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {faq.answer}
                  </div>
                </details>
              ))}
            </div>
          </section>
        )}

        {/* Related Tools */}
        {relatedTools.length > 0 && (
          <section className="mt-10">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                Related Tools
              </h2>
              <Link
                href={`/category/${tool.category}`}
                className="text-sm font-semibold text-indigo-700 hover:underline dark:text-indigo-400"
              >
                All {category.label} →
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {relatedTools.map((t) => (
                <ToolCard key={t.slug} tool={t} />
              ))}
            </div>
          </section>
        )}

        {/* Contextual Guides & Cross-Category Internal Linking */}
        <section className="mt-10 rounded-2xl border border-slate-200 bg-slate-50/80 p-5 sm:p-6 dark:border-slate-700/70 dark:bg-slate-800/50 space-y-5">
          {relatedGuides.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  Helpful Step-by-Step Guides
                </h2>
                <Link href="/blog" className="text-xs font-semibold text-indigo-700 hover:underline dark:text-indigo-400">
                  All guides →
                </Link>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {relatedGuides.map((g) => (
                  <Link
                    key={g.slug}
                    href={`/blog/${g.slug}`}
                    className="rounded-xl border border-slate-200 bg-white p-3.5 hover:border-indigo-400 transition-colors dark:border-slate-700 dark:bg-slate-900"
                  >
                    <span className="text-[11px] font-semibold text-indigo-700 dark:text-indigo-400">
                      {g.category} · {g.readTime}
                    </span>
                    <h3 className="mt-1 text-sm font-semibold text-slate-900 dark:text-white line-clamp-2">
                      {g.title}
                    </h3>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1 border-t border-slate-200/80 dark:border-slate-700/60">
            <div className="flex flex-wrap gap-2">
              {Object.entries(CATEGORIES).map(([key, cat]) => (
                <Link
                  key={key}
                  href={`/category/${key}`}
                  className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:border-indigo-400 hover:text-indigo-700 transition-colors dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-indigo-400"
                >
                  {cat.icon} {cat.label}
                </Link>
              ))}
            </div>
            {comparisonLink && (
              <Link
                href={comparisonLink.href}
                className="text-xs font-semibold text-indigo-700 hover:underline dark:text-indigo-400"
              >
                {comparisonLink.label} →
              </Link>
            )}
          </div>
        </section>
      </div>
    </>
  );
}
