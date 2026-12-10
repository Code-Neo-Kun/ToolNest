"use client";
import Link from "next/link";
import { Clock, X } from "lucide-react";
import { useRecentTools } from "@/hooks/useRecentTools";
import { getToolBySlug } from "@/lib/tools-registry";

export function RecentToolsRow() {
  const { recent, clearRecent } = useRecentTools();

  const tools = recent
    .map((slug) => getToolBySlug(slug))
    .filter(Boolean) as ReturnType<typeof getToolBySlug>[];

  if (tools.length === 0) return null;

  return (
    <section className="py-6 border-b border-slate-100 dark:border-slate-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-3">
          <h2 className="flex items-center gap-2 text-sm font-semibold text-slate-800 dark:text-slate-200">
            <Clock className="h-4 w-4 text-slate-600 dark:text-slate-400" aria-hidden="true" />
            Recently Used
          </h2>
          <button
            type="button"
            onClick={clearRecent}
            className="flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200 transition-colors cursor-pointer"
          >
            <X className="h-3 w-3" aria-hidden="true" /> Clear
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          {tools.map((tool) => (
            <Link
              key={tool!.slug}
              href={`/tools/${tool!.slug}`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:border-indigo-400 hover:text-indigo-700 transition-colors dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-indigo-500 dark:hover:text-indigo-300"
            >
              <span className="text-base leading-none" aria-hidden="true">{tool!.icon}</span>
              {tool!.name}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
