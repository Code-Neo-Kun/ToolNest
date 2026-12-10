"use client";
import { useState } from "react";
import { ToolLayout } from "@/components/layout/ToolLayout";
import { CopyButton } from "@/components/ui/CopyButton";
import { Button } from "@/components/ui/Button";
import { getToolBySlug } from "@/lib/tools-registry";
import { downloadBlob } from "@/lib/utils";
import { Download } from "lucide-react";

const tool = getToolBySlug("sitemap-generator")!;

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function SitemapGeneratorTool() {
  const [baseUrl, setBaseUrl] = useState("https://example.com");
  const [paths, setPaths] = useState("/\n/about\n/contact\n/blog\n/tools");
  const [changeFreq, setChangeFreq] = useState("weekly");

  const cleanBase = baseUrl.replace(/\/$/, "");
  const urlList = paths
    .split("\n")
    .map((p) => p.trim())
    .filter((p) => p.length > 0);
  const today = new Date().toISOString().split("T")[0];

  const xmlOutput = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urlList.map((path) => {
      const fullUrl = path.startsWith("http")
        ? path
        : `${cleanBase}${path.startsWith("/") ? "" : "/"}${path}`;
      return `  <url>\n    <loc>${escapeXml(fullUrl)}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${changeFreq}</changefreq>\n    <priority>${path === "/" ? "1.0" : "0.8"}</priority>\n  </url>`;
    }),
    "</urlset>",
  ].join("\n");

  const handleDownload = () => {
    const blob = new Blob([xmlOutput], { type: "application/xml" });
    downloadBlob(blob, "sitemap.xml");
  };

  return (
    <ToolLayout tool={tool}>
      <div className="space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="sitemap-base" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
              Website Base URL
            </label>
            <input
              id="sitemap-base"
              type="url"
              value={baseUrl}
              onChange={(e) => setBaseUrl(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div>
            <label htmlFor="sitemap-freq" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
              Change Frequency
            </label>
            <select
              id="sitemap-freq"
              value={changeFreq}
              onChange={(e) => setChangeFreq(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="daily">Daily</option>
              <option value="weekly">Weekly</option>
              <option value="monthly">Monthly</option>
              <option value="yearly">Yearly</option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="sitemap-paths" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
            Page Paths (one per line)
          </label>
          <textarea
            id="sitemap-paths"
            rows={5}
            value={paths}
            onChange={(e) => setPaths(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 font-mono text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span className="font-bold text-xs uppercase tracking-wider text-slate-600 dark:text-slate-400">
              Generated sitemap.xml ({urlList.length} URLs)
            </span>
            <div className="flex gap-2">
              <CopyButton text={xmlOutput} size="sm" />
              <Button size="sm" onClick={handleDownload}>
                <Download className="h-3.5 w-3.5" aria-hidden="true" /> Download XML
              </Button>
            </div>
          </div>
          <pre className="overflow-x-auto font-mono text-xs text-slate-800 dark:text-slate-200 whitespace-pre max-h-64">
            {xmlOutput}
          </pre>
        </div>
      </div>
    </ToolLayout>
  );
}
