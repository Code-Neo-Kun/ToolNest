import type { Metadata } from "next";
import Link from "next/link";
import { CATEGORIES, TOOLS, getPopularTools, searchTools } from "@/lib/tools-registry";
import { ToolCard } from "@/components/ui/ToolCard";
import { SearchBox } from "@/components/ui/SearchBox";

interface Props {
  searchParams: Promise<{ q?: string }>;
}

export async function generateMetadata({
  searchParams,
}: Props): Promise<Metadata> {
  const { q } = await searchParams;
  const query = q?.trim() ?? "";
  return {
    title: query ? `"${query}" — Search Tools` : "Search Tools",
    description: query
      ? `Free online tool search results for "${query}" on ToolNest.`
      : `Search ${TOOLS.length}+ free browser-only tools on ToolNest — images, PDFs, developer utilities, SEO, and finance.`,
    alternates: {
      canonical: "/search",
    },
    robots: { index: false, follow: true },
  };
}

const POPULAR_QUERIES = [
  "compress",
  "resize",
  "pdf merge",
  "json",
  "jwt",
  "regex",
  "gst",
  "tax",
  "webp",
  "qr code",
];

export default async function SearchPage({ searchParams }: Props) {
  const { q } = await searchParams;
  const query = q?.trim() ?? "";
  const results = query ? searchTools(query) : [];
  const popularTools = getPopularTools().slice(0, 8);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 max-w-2xl">
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Search Free Online Tools
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400">
          Find any of ToolNest&apos;s {TOOLS.length} browser-only utilities by task, file format, or keyword.
        </p>

        <SearchBox
          autoFocus
          showButton
          defaultValue={query}
          className="mt-5"
          placeholder={`Search ${TOOLS.length} tools (e.g. image resizer, 50kb, json, merge pdf)...`}
        />

        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
          <span className="font-medium text-slate-500 dark:text-slate-400">Try:</span>
          {POPULAR_QUERIES.map((term) => (
            <Link
              key={term}
              href={`/search?q=${encodeURIComponent(term)}`}
              className="rounded-full border border-slate-200 bg-white px-3 py-1 font-medium text-slate-700 hover:border-indigo-400 hover:text-indigo-700 transition-colors dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:text-indigo-300"
            >
              {term}
            </Link>
          ))}
        </div>
      </div>

      {query ? (
        <>
          <p className="mb-6 text-sm text-slate-600 dark:text-slate-400">
            {results.length === 0
              ? `No results found for "${query}".`
              : `${results.length} matching tool${results.length !== 1 ? "s" : ""} for "${query}"`}
          </p>
          {results.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {results.map((tool) => (
                <ToolCard key={tool.slug} tool={tool} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-10 text-center dark:border-slate-800 dark:bg-slate-900/50">
              <p className="text-slate-600 dark:text-slate-300 mb-4">
                Try another keyword above or browse tools by category below.
              </p>
              <Link
                href="/all-tools"
                className="inline-flex rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 transition-colors"
              >
                Browse All {TOOLS.length} Tools
              </Link>
            </div>
          )}
        </>
      ) : (
        <div className="space-y-10">
          <section>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
              Browse Categories
            </h2>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
              {Object.entries(CATEGORIES).map(([key, cat]) => (
                <Link
                  key={key}
                  href={`/category/${key}`}
                  className="rounded-xl border border-slate-200 bg-white p-3.5 text-center hover:border-indigo-400 transition-colors dark:border-slate-700 dark:bg-slate-800"
                >
                  <span className="block text-2xl" aria-hidden="true">{cat.icon}</span>
                  <span className="mt-1.5 block text-xs font-semibold text-slate-800 dark:text-slate-200">
                    {cat.label}
                  </span>
                </Link>
              ))}
            </div>
          </section>

          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Popular Tools
              </h2>
              <Link href="/all-tools" className="text-xs font-semibold text-indigo-700 dark:text-indigo-400 hover:underline">
                View all {TOOLS.length} tools →
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {popularTools.map((tool) => (
                <ToolCard key={tool.slug} tool={tool} />
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
