import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, X } from "lucide-react";

interface ComparisonData {
  slug: string;
  competitor: string;
  toolName: string;
  toolSlug: string;
  title: string;
  description: string;
  rows: { feature: string; toolnest: string | boolean; competitor: string | boolean }[];
}

const COMPARISONS: Record<string, ComparisonData> = {
  iloveimg: {
    slug: "iloveimg",
    competitor: "iLoveIMG",
    toolName: "Image Resizer & Compressor",
    toolSlug: "image-resizer",
    title: "ToolNest vs iLoveIMG — Free Browser-Only Alternative",
    description:
      "Compare ToolNest with iLoveIMG. Learn how 100% client-side processing removes upload waiting, file caps, and display ads.",
    rows: [
      { feature: "Files Uploaded to Remote Server", toolnest: false, competitor: true },
      { feature: "Display Ads on Free Tier", toolnest: false, competitor: true },
      { feature: "Account Required for Bulk Workflows", toolnest: false, competitor: "Paid plan for higher caps" },
      { feature: "Preset Dimensions + Target KB Compression", toolnest: true, competitor: "Dimensions / % only" },
      { feature: "Dark Mode", toolnest: true, competitor: false },
      { feature: "Price", toolnest: "100% Free", competitor: "Freemium ($5–$9/mo)" },
    ],
  },
  imresizer: {
    slug: "imresizer",
    competitor: "ImResizer",
    toolName: "Image Resizer",
    toolSlug: "image-resizer",
    title: "ToolNest vs ImResizer — Ad-Free Client-Side Image Toolkit",
    description:
      "Compare ToolNest and ImResizer across precision unit resizing (px, cm, mm, in), exact KB compression, dark mode, and developer/PDF tools.",
    rows: [
      { feature: "Client-Side Browser Processing", toolnest: true, competitor: true },
      { feature: "Units: px, %, cm, mm, inches", toolnest: true, competitor: true },
      { feature: "Exact Target KB Compression", toolnest: true, competitor: true },
      { feature: "Dark Mode", toolnest: true, competitor: false },
      { feature: "Bundled PDF, Developer, SEO & Finance Suite", toolnest: "70+ Tools", competitor: "Image-only" },
    ],
  },
  imageresizer: {
    slug: "imageresizer",
    competitor: "ImageResizer.com",
    toolName: "Image Resizer",
    toolSlug: "image-resizer",
    title: "ToolNest vs ImageResizer.com — Zero-Upload Alternative",
    description:
      "Compare ToolNest with ImageResizer.com on privacy, batch caps, pricing, and instant browser resizing.",
    rows: [
      { feature: "Files Never Leave Your Browser", toolnest: true, competitor: "Uploaded & wiped later" },
      { feature: "Free Tier Batch/Size Caps", toolnest: "No artificial cap", competitor: "5 images / 10MB free cap" },
      { feature: "Dark Mode", toolnest: true, competitor: true },
      { feature: "Pricing", toolnest: "100% Free", competitor: "Freemium Pro/Ultra tiers" },
    ],
  },
  ilovepdf: {
    slug: "ilovepdf",
    competitor: "iLovePDF",
    toolName: "PDF Tools Suite",
    toolSlug: "pdf-merge",
    title: "ToolNest vs iLovePDF — Private Client-Side PDF Alternative",
    description:
      "Merge, split, rotate, crop, watermark, and compress PDFs directly in your browser with ToolNest — zero cloud uploads and no task caps.",
    rows: [
      { feature: "Local Browser Processing (pdf-lib)", toolnest: true, competitor: false },
      { feature: "No Upload / No Cloud Retention", toolnest: true, competitor: false },
      { feature: "Account Required", toolnest: false, competitor: "For larger limits" },
      { feature: "Ad-Free Interface", toolnest: true, competitor: "Paid plan only" },
    ],
  },
};

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return Object.keys(COMPARISONS).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = COMPARISONS[slug];
  if (!item) return {};
  return {
    title: { absolute: item.title },
    description: item.description,
    alternates: { canonical: `/vs/${item.slug}` },
  };
}

export default async function ComparisonPage({ params }: Props) {
  const { slug } = await params;
  const item = COMPARISONS[slug];
  if (!item) notFound();

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <Link
        href="/all-tools"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 mb-8"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Browse All Tools
      </Link>

      <div className="mb-10 text-center">
        <span className="rounded-full bg-indigo-100 text-indigo-800 px-3 py-1 text-xs font-semibold dark:bg-indigo-950/50 dark:text-indigo-300">
          Side-by-Side Comparison
        </span>
        <h1 className="mt-3 text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl tracking-tight">
          ToolNest vs {item.competitor}
        </h1>
        <p className="mt-3 text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
          {item.description}
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-800 overflow-x-auto mb-10">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-900/50">
              <th className="p-4 font-bold text-slate-900 dark:text-white">Capability</th>
              <th className="p-4 font-bold text-indigo-700 dark:text-indigo-400">ToolNest</th>
              <th className="p-4 font-bold text-slate-700 dark:text-slate-300">{item.competitor}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-700/60">
            {item.rows.map((row, i) => (
              <tr key={i} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                <td className="p-4 font-medium text-slate-900 dark:text-slate-200">{row.feature}</td>
                <td className="p-4 font-semibold text-indigo-700 dark:text-indigo-300">
                  {typeof row.toolnest === "boolean" ? (
                    row.toolnest ? (
                      <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400">
                        <Check className="h-4 w-4" aria-hidden="true" /> Yes
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400">
                        <X className="h-4 w-4" aria-hidden="true" /> No
                      </span>
                    )
                  ) : (
                    row.toolnest
                  )}
                </td>
                <td className="p-4 text-slate-600 dark:text-slate-400">
                  {typeof row.competitor === "boolean" ? (
                    row.competitor ? (
                      <span className="inline-flex items-center gap-1">
                        <Check className="h-4 w-4" aria-hidden="true" /> Yes
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1">
                        <X className="h-4 w-4" aria-hidden="true" /> No
                      </span>
                    )
                  ) : (
                    row.competitor
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="rounded-2xl bg-indigo-600 p-8 text-center text-white shadow-lg">
        <h2 className="text-2xl font-bold">Try {item.toolName} in Your Browser</h2>
        <p className="mt-2 text-indigo-50 text-sm max-w-lg mx-auto">
          No signups, no ads, and zero file uploads to any server.
        </p>
        <Link
          href={`/tools/${item.toolSlug}`}
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-bold text-indigo-700 shadow hover:bg-indigo-50 transition-colors"
        >
          Open {item.toolName} <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
