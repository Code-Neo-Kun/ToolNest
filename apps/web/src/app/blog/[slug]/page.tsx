import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { BLOG_POSTS, getBlogPostBySlug } from "@/lib/blog-data";
import { getToolBySlug, CATEGORIES } from "@/lib/tools-registry";
import { SITE_URL, SITE_NAME } from "@/lib/site-config";
import { ArrowLeft, ArrowRight, Calendar, Clock, User, Wrench } from "lucide-react";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image",
      images: ["/og-image.png"],
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const relatedTool = getToolBySlug(post.relatedToolSlug);
  const secondaryTools = (post.secondaryToolSlugs ?? [])
    .map((s) => getToolBySlug(s))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));
  const otherGuides = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);
  const categoryInfo = CATEGORIES[post.categorySlug as keyof typeof CATEGORIES];

  const schemas = JSON.stringify([
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: post.title,
      description: post.description,
      author: { "@type": "Person", name: post.author },
      publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
      mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
        { "@type": "ListItem", position: 3, name: post.title, item: `${SITE_URL}/blog/${post.slug}` },
      ],
    },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: schemas }}
      />
      <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to Blog
          </Link>
          {categoryInfo && (
            <Link
              href={`/category/${post.categorySlug}`}
              className="text-xs font-semibold text-indigo-700 hover:underline dark:text-indigo-400"
            >
              Browse {categoryInfo.label} →
            </Link>
          )}
        </div>

        <header className="mb-8">
          <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-300">
            {post.category}
          </span>
          <h1 className="mt-3 text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl leading-tight tracking-tight">
            {post.title}
          </h1>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            {post.description}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-slate-600 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800 pb-6">
            <span className="flex items-center gap-1">
              <User className="h-3.5 w-3.5" aria-hidden="true" /> {post.author}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" aria-hidden="true" /> {post.date}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" /> {post.readTime}
            </span>
          </div>
        </header>

        <div className="space-y-6 text-slate-700 dark:text-slate-300 leading-relaxed">
          {post.sections.map((section, idx) => (
            <section key={idx} className="space-y-3">
              {section.heading && (
                <h2 className="text-xl font-bold text-slate-900 dark:text-white pt-2">
                  {section.heading}
                </h2>
              )}
              {section.paragraphs.map((p, i) => (
                <p key={i} className="text-base text-slate-700 dark:text-slate-300">
                  {p}
                </p>
              ))}
              {section.bullets && section.bullets.length > 0 && (
                <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base text-slate-700 dark:text-slate-300">
                  {section.bullets.map((b, j) => (
                    <li key={j}>{b}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {relatedTool && (
          <div className="mt-10 rounded-2xl border border-indigo-200 bg-indigo-50/70 p-6 dark:border-indigo-900/50 dark:bg-indigo-950/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wide text-indigo-700 dark:text-indigo-300">
                Recommended Browser Tool
              </span>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 mt-1">
                <span aria-hidden="true">{relatedTool.icon}</span> {relatedTool.name}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                {relatedTool.description}
              </p>
            </div>
            <Link
              href={`/tools/${relatedTool.slug}`}
              className="shrink-0 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 transition-colors shadow-sm"
            >
              <Wrench className="h-4 w-4" aria-hidden="true" /> Open Tool
            </Link>
          </div>
        )}

        {secondaryTools.length > 0 && (
          <section className="mt-8">
            <h2 className="text-base font-bold text-slate-900 dark:text-white mb-3">
              Related Tools Mentioned in This Guide
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {secondaryTools.map((t) => (
                <Link
                  key={t.slug}
                  href={`/tools/${t.slug}`}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 hover:border-indigo-400 hover:text-indigo-700 transition-colors dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:text-indigo-400"
                >
                  <span aria-hidden="true">{t.icon}</span> {t.name}
                </Link>
              ))}
            </div>
          </section>
        )}

        <section className="mt-12 border-t border-slate-200 dark:border-slate-800 pt-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">More Guides</h2>
            <Link href="/blog" className="text-xs font-semibold text-indigo-700 dark:text-indigo-400 hover:underline">
              All guides →
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {otherGuides.map((g) => (
              <Link
                key={g.slug}
                href={`/blog/${g.slug}`}
                className="rounded-xl border border-slate-200 bg-white p-4 hover:border-indigo-400 transition-colors dark:border-slate-700 dark:bg-slate-800"
              >
                <span className="text-[11px] font-semibold text-indigo-700 dark:text-indigo-400">{g.category}</span>
                <h3 className="mt-1 text-sm font-bold text-slate-900 dark:text-white line-clamp-2">{g.title}</h3>
                <span className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-slate-600 dark:text-slate-400">
                  Read <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </article>
    </>
  );
}
