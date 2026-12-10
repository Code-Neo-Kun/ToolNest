import type { Metadata } from "next";
import { TOOLS, CATEGORIES, type ToolCategory } from "@/lib/tools-registry";
import { SITE_URL } from "@/lib/site-config";
import { ToolCard } from "@/components/ui/ToolCard";
import Link from "next/link";

const categoryCount = Object.keys(CATEGORIES).length;
const functionalCount = TOOLS.filter((t) => t.isFunctional).length;

export const metadata: Metadata = {
  title: "All Free Online Tools",
  description: `Browse all ${functionalCount}+ free browser-only online tools across ${categoryCount} categories — image resizer, compressor, PDF tools, JSON formatter, SEO, and finance calculators.`,
  keywords: [
    "all free online tools",
    "browser only tools",
    "no upload pdf tools",
    "online image resizer and compressor",
    "developer utilities",
    "seo and finance calculators",
  ],
  alternates: {
    canonical: "/all-tools",
  },
  openGraph: {
    title: "All Free Online Tools | ToolNest",
    description: `${functionalCount}+ free online tools across ${categoryCount} categories. Zero uploads, zero ads, no signup.`,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "ToolNest — All Free Online Tools",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og-image.png"],
  },
};

export default function AllToolsPage() {
  const categories = Object.keys(CATEGORIES) as ToolCategory[];
  const functionalTools = TOOLS.filter((t) => t.isFunctional);

  const itemListSchema = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "All Free Online Tools — ToolNest",
    description: `${functionalTools.length}+ free browser-only online tools — no signup required`,
    numberOfItems: functionalTools.length,
    itemListElement: functionalTools.map((tool, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: tool.name,
      description: tool.description,
      url: `${SITE_URL}/tools/${tool.slug}`,
    })),
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: itemListSchema }}
      />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            All Tools
          </h1>
          <p className="mt-2 text-slate-600 dark:text-slate-400">
            {TOOLS.length} free browser-only tools across {categories.length} categories — no signup, no server uploads
          </p>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Every utility below executes directly on your device using HTML5 Canvas, WebCrypto, or WebAssembly. Jump to a category using the quick filters or launch any tool immediately.
          </p>
        </div>

        <div className="mb-8 flex flex-wrap gap-2">
          {categories.map((key) => {
            const cat = CATEGORIES[key];
            const count = TOOLS.filter((t) => t.category === key).length;
            return (
              <Link
                key={key}
                href={`#${key}`}
                className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:border-indigo-400 hover:text-indigo-700 transition-colors dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:text-indigo-400"
              >
                {cat.icon} {cat.label} ({count})
              </Link>
            );
          })}
        </div>

        {categories.map((key) => {
          const cat = CATEGORIES[key];
          const tools = TOOLS.filter((t) => t.category === key);
          return (
            <section key={key} id={key} className="mb-12 scroll-mt-20">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-2xl" aria-hidden="true">{cat.icon}</span>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  {cat.label}
                </h2>
                <Link
                  href={`/category/${key}`}
                  className="ml-auto text-sm font-medium text-indigo-700 hover:underline dark:text-indigo-400"
                >
                  {tools.length} tools →
                </Link>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {tools.map((tool) => (
                  <ToolCard key={tool.slug} tool={tool} />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
