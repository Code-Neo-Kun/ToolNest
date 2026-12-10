"use client";
import { useState } from "react";
import { ToolLayout } from "@/components/layout/ToolLayout";
import { CopyButton } from "@/components/ui/CopyButton";
import { getToolBySlug } from "@/lib/tools-registry";

const tool = getToolBySlug("og-preview")!;

export function OgPreviewTool() {
  const [title, setTitle] = useState("ToolNest — Free Browser-Only Online Tools");
  const [description, setDescription] = useState(
    "Resize images, compress to exact KB, edit PDFs, and run developer utilities locally in your browser with zero uploads.",
  );
  const [imageUrl, setImageUrl] = useState("/og-image.png");
  const [siteUrl, setSiteUrl] = useState("tool-nest-virid.vercel.app");

  const metaHtml = [
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:image" content="${imageUrl}" />`,
    `<meta property="og:url" content="https://${siteUrl.replace(/^https?:\/\//, "")}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
    `<meta name="twitter:image" content="${imageUrl}" />`,
  ].join("\n");

  return (
    <ToolLayout tool={tool}>
      <div className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="og-title" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
              OG Title
            </label>
            <input
              id="og-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div>
            <label htmlFor="og-domain" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
              Domain / Site URL
            </label>
            <input
              id="og-domain"
              type="text"
              value={siteUrl}
              onChange={(e) => setSiteUrl(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>

        <div>
          <label htmlFor="og-desc" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
            OG Description
          </label>
          <textarea
            id="og-desc"
            rows={2}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div>
          <label htmlFor="og-img" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
            Open Graph Image URL
          </label>
          <input
            id="og-img"
            type="text"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div>
          <span className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-3">
            Social Link Card Preview (1.91:1)
          </span>
          <div className="max-w-md mx-auto overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md dark:border-slate-700 dark:bg-slate-900">
            <div className="aspect-[1.91/1] w-full bg-slate-100 dark:bg-slate-800 relative overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={imageUrl}
                alt="Open Graph preview"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-4 space-y-1">
              <span className="text-xs uppercase text-slate-600 dark:text-slate-400 font-semibold">
                {siteUrl}
              </span>
              <h4 className="font-bold text-slate-900 dark:text-white text-base leading-snug line-clamp-1">
                {title}
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                {description}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-900">
          <div className="flex items-center justify-between mb-2">
            <span className="font-bold text-xs uppercase tracking-wider text-slate-600 dark:text-slate-400">
              Ready-to-paste HTML Meta Tags
            </span>
            <CopyButton text={metaHtml} size="sm" />
          </div>
          <pre className="overflow-x-auto font-mono text-xs text-slate-800 dark:text-slate-200 whitespace-pre">
            {metaHtml}
          </pre>
        </div>
      </div>
    </ToolLayout>
  );
}
