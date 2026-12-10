import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  CATEGORIES,
  getToolsByCategory,
  type ToolCategory,
} from "@/lib/tools-registry";
import { SITE_URL } from "@/lib/site-config";
import { BLOG_POSTS } from "@/lib/blog-data";
import { ToolCard } from "@/components/ui/ToolCard";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return Object.keys(CATEGORIES).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cat = CATEGORIES[slug as ToolCategory];
  if (!cat) return {};
  const categoryTools = getToolsByCategory(slug as ToolCategory);
  const count = categoryTools.length;
  const keywords = Array.from(
    new Set([
      cat.label.toLowerCase(),
      `free ${cat.label.toLowerCase()}`,
      `browser ${cat.label.toLowerCase()}`,
      ...categoryTools.flatMap((t) => t.keywords).slice(0, 12),
    ]),
  );

  const rawDesc = `${count} free online ${cat.label.toLowerCase()} — ${cat.description} No signup required.`;
  const description = rawDesc.slice(0, 160);

  return {
    title: `${cat.label} — ${count} Free Online Tools`,
    description,
    keywords,
    alternates: {
      canonical: `/category/${slug}`,
    },
    openGraph: {
      title: `${cat.label} — ${count} Free Online Tools | ToolNest`,
      description,
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: `${cat.label} — ToolNest`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      images: ["/og-image.png"],
    },
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const cat = CATEGORIES[slug as ToolCategory];
  if (!cat) notFound();

  const tools = getToolsByCategory(slug as ToolCategory);

  const jsonLd = JSON.stringify([
    {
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
          name: "Categories",
          item: `${SITE_URL}/category`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: cat.label,
          item: `${SITE_URL}/category/${slug}`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: `${cat.label} — Free Online Tools`,
      description: cat.description,
      url: `${SITE_URL}/category/${slug}`,
      numberOfItems: tools.length,
      hasPart: tools.map((tool) => ({
        "@type": "WebApplication",
        name: tool.name,
        description: tool.description,
        url: `${SITE_URL}/tools/${tool.slug}`,
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Any",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
      })),
    },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd }}
      />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-400"
        >
          <Link href="/" className="hover:text-indigo-600 dark:hover:text-indigo-400">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <Link href="/category" className="hover:text-indigo-600 dark:hover:text-indigo-400">
            Categories
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="font-medium text-slate-900 dark:text-slate-100">{cat.label}</span>
        </nav>

        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-4xl" aria-hidden="true">{cat.icon}</span>
            <div>
              <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
                {cat.label}
              </h1>
              <p className="text-slate-600 dark:text-slate-400">
                {tools.length} free browser-only tools — no signup, no server uploads
              </p>
            </div>
          </div>
          {cat.description && (
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {cat.description} Every tool in {cat.label} runs locally inside your browser using modern Web APIs so your files and inputs never leave your device.
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {tools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>

        {/* Category Guide, Privacy Guarantee & FAQs */}
        <section aria-labelledby="category-overview-heading" className="mt-14 grid gap-8 lg:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/60 lg:col-span-2">
            <h2 id="category-overview-heading" className="text-xl font-bold text-slate-900 dark:text-white">
              Why use ToolNest for {cat.label}?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {cat.description} Whether you need quick one-off conversions or repeatable daily workflows, our {cat.label.toLowerCase()} suite gives you instant results with zero queues, zero watermarks, and zero account walls.
            </p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-100 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/50">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">100% Client-Side Privacy</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  Processing executes directly on your CPU/GPU inside the browser tab. Sensitive documents, images, and code never touch external servers.
                </p>
              </div>
              <div className="rounded-xl border border-slate-100 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/50">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Included Popular Tools</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  Jump straight into {tools.slice(0, 4).map((t) => t.name).join(", ")}{tools.length > 4 ? `, and ${tools.length - 4} more` : ""}.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/60">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Frequently Asked Questions</h2>
            <dl className="mt-4 space-y-4 text-sm">
              <div>
                <dt className="font-semibold text-slate-900 dark:text-white">Are these {cat.label.toLowerCase()} completely free?</dt>
                <dd className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  Yes. All {tools.length} tools in {cat.label} are free to use without signups, daily quotas, or watermarks.
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-slate-900 dark:text-white">Do my files get uploaded to a server?</dt>
                <dd className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  No. Every utility processes inputs locally inside your browser using HTML5 Canvas, WebAssembly, or Web APIs.
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-slate-900 dark:text-white">Do these tools work on mobile devices?</dt>
                <dd className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  Yes, all layouts adapt cleanly for phones, tablets, and desktop screens.
                </dd>
              </div>
            </dl>
          </div>
        </section>

        {BLOG_POSTS.filter((p) => p.categorySlug === slug).length > 0 && (
          <section className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/60">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Guides for {cat.label}
              </h2>
              <Link href="/blog" className="text-xs font-semibold text-indigo-700 dark:text-indigo-400 hover:underline">
                All guides →
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {BLOG_POSTS.filter((p) => p.categorySlug === slug).map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 hover:border-indigo-400 transition-colors dark:border-slate-700 dark:bg-slate-800"
                >
                  <span className="text-[11px] font-semibold text-indigo-700 dark:text-indigo-400">{post.readTime}</span>
                  <h3 className="mt-1 text-sm font-bold text-slate-900 dark:text-white line-clamp-2">{post.title}</h3>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 line-clamp-2">{post.description}</p>
                </Link>
              ))}
            </div>
          </section>
        )}

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: [
                {
                  "@type": "Question",
                  name: `Are these ${cat.label.toLowerCase()} completely free?`,
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: `Yes. All ${tools.length} tools in ${cat.label} are free to use without signups, daily quotas, or watermarks.`,
                  },
                },
                {
                  "@type": "Question",
                  name: "Do my files get uploaded to a server?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "No. Every utility processes inputs locally inside your browser using HTML5 Canvas, WebAssembly, or Web APIs.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Do these tools work on mobile devices?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Yes, all layouts adapt cleanly for phones, tablets, and desktop screens.",
                  },
                },
              ],
            }),
          }}
        />
      </div>
    </>
  );
}
