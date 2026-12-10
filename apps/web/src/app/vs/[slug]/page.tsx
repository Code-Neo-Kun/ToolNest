import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, Shield, Sparkles, X } from "lucide-react";

interface ComparisonData {
  slug: string;
  competitor: string;
  toolName: string;
  toolSlug: string;
  title: string;
  description: string;
  summary: string;
  highlights: { title: string; body: string }[];
  rows: { feature: string; toolnest: string | boolean; competitor: string | boolean }[];
}

export const COMPARISONS: Record<string, ComparisonData> = {
  iloveimg: {
    slug: "iloveimg",
    competitor: "iLoveIMG",
    toolName: "Image Resizer & Compressor",
    toolSlug: "image-resizer",
    title: "ToolNest vs iLoveIMG — Free Browser-Only Alternative",
    description:
      "Compare ToolNest with iLoveIMG. Learn how 100% client-side processing removes upload waiting, file caps, and display ads.",
    summary:
      "iLoveIMG requires uploading images to cloud servers and caps unauthenticated bulk tasks alongside display advertising. ToolNest runs image resizing, exact KB compression, cropping, and WebP conversion locally in browser memory.",
    highlights: [
      {
        title: "No Remote Image Uploads",
        body: "Passport portraits, ID cards, and client product photos never leave your device memory when resized or compressed.",
      },
      {
        title: "Target KB Precision Built In",
        body: "Lock outputs cleanly under 20 KB, 50 KB, or 100 KB for government and exam portals alongside px/cm/mm resizing.",
      },
    ],
    rows: [
      { feature: "Files Uploaded to Remote Server", toolnest: false, competitor: true },
      { feature: "Display Ads on Free Tier", toolnest: false, competitor: true },
      { feature: "Account Required for Bulk Workflows", toolnest: false, competitor: "Paid plan for higher caps" },
      { feature: "Preset Dimensions + Target KB Compression", toolnest: true, competitor: "Dimensions / % only" },
      { feature: "Dark Mode", toolnest: true, competitor: false },
      { feature: "Bundled PDF, Dev, SEO & Finance Suite", toolnest: "70+ Tools", competitor: "Image-only" },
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
    summary:
      "Both ImResizer and ToolNest support client-side unit resizing for official documents, but ToolNest pairs clean ad-free UI and full dark mode with PDF merging, EXIF stripping, batch ZIP compression, and 70+ everyday utilities.",
    highlights: [
      {
        title: "Focused Ad-Free Workspace",
        body: "Zero display ads, zero popups, and responsive controls designed for both mobile browsers and desktop workflows.",
      },
      {
        title: "End-to-End Document Prep",
        body: "Go straight from Image Resizer to Image Compressor, Cropper, EXIF Remover, or JPG-to-PDF inside one consistent app.",
      },
    ],
    rows: [
      { feature: "Client-Side Browser Processing", toolnest: true, competitor: true },
      { feature: "Units: px, %, cm, mm, inches", toolnest: true, competitor: true },
      { feature: "Exact Target KB Compression", toolnest: true, competitor: true },
      { feature: "Display Ads", toolnest: false, competitor: true },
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
    summary:
      "ImageResizer.com processes uploaded files remotely with free-tier batch and size limits. ToolNest keeps pixels inside your browser tab so resizing and batch compression finish immediately without waiting on network round-trips.",
    highlights: [
      {
        title: "No Artificial Wait Time",
        body: "Local Canvas & WASM scaling processes images instantaneously instead of waiting for upload and server download cycles.",
      },
      {
        title: "Physical Print & Portal Presets",
        body: "Switch effortlessly between px, cm, mm, inches, DPI presets, Instagram, YouTube, and LinkedIn aspect ratios.",
      },
    ],
    rows: [
      { feature: "Files Never Leave Your Browser", toolnest: true, competitor: "Uploaded & wiped later" },
      { feature: "Free Tier Batch/Size Caps", toolnest: "No artificial cap", competitor: "5 images / 10MB free cap" },
      { feature: "Dark Mode", toolnest: true, competitor: true },
      { feature: "Full 70-Tool Productivity Suite Included", toolnest: true, competitor: false },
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
    summary:
      "Uploading bank statements, tax returns, or signed legal contracts to cloud PDF editors carries unnecessary exposure. ToolNest uses pdf-lib inside your browser so documents never cross the network.",
    highlights: [
      {
        title: "Safe for Confidential Documents",
        body: "Keep Aadhaar PDFs, payslips, tax forms, and NDAs strictly in local RAM from drop to download.",
      },
      {
        title: "11 Integrated PDF Utilities",
        body: "Merge, split, compress, rotate, crop, reorder pages, add page numbers, watermark, extract pages, and convert JPG to PDF.",
      },
    ],
    rows: [
      { feature: "Local Browser Processing (pdf-lib)", toolnest: true, competitor: false },
      { feature: "No Upload / No Cloud Retention", toolnest: true, competitor: false },
      { feature: "Account Required", toolnest: false, competitor: "For larger limits" },
      { feature: "Ad-Free Interface", toolnest: true, competitor: "Paid plan only" },
    ],
  },
  tinypng: {
    slug: "tinypng",
    competitor: "TinyPNG",
    toolName: "Batch Image Compressor",
    toolSlug: "batch-image-compressor",
    title: "ToolNest vs TinyPNG — Client-Side Image Compression Without Upload Caps",
    description:
      "Compare ToolNest and TinyPNG for compressing JPG, PNG, and WebP images without the 20-image queue or remote uploads.",
    summary:
      "TinyPNG compresses images by uploading every file to remote servers and caps free sessions at 20 files / 5 MB each. ToolNest compresses single or multiple images locally with instant Target KB control and ZIP download.",
    highlights: [
      {
        title: "Target Exact KB Size",
        body: "Dial in 20 KB, 50 KB, 100 KB, or custom limits instead of accepting one blind server compression pass.",
      },
      {
        title: "Batch ZIP Download Locally",
        body: "Optimize product photos and blog assets locally and export everything cleanly in a single archive.",
      },
    ],
    rows: [
      { feature: "Zero Server Upload", toolnest: true, competitor: false },
      { feature: "20-File / 5MB Free Session Limit", toolnest: "No server cap", competitor: "Yes (20 files / 5MB)" },
      { feature: "Exact Target KB Mode", toolnest: true, competitor: false },
      { feature: "Dark Mode + Ad-Free Workspace", toolnest: true, competitor: false },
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
    openGraph: {
      title: item.title,
      description: item.description,
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: item.title }],
    },
  };
}

export default async function ComparisonPage({ params }: Props) {
  const { slug } = await params;
  const item = COMPARISONS[slug];
  if (!item) notFound();

  const otherComparisons = Object.values(COMPARISONS).filter((c) => c.slug !== item.slug);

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
        <p className="mt-3 text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
          {item.summary}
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

      <section className="grid gap-4 sm:grid-cols-2 mb-10">
        {item.highlights.map((h) => (
          <div key={h.title} className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-800">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400 mb-2">
              <Shield className="h-4 w-4" aria-hidden="true" /> Key Advantage
            </div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">{h.title}</h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{h.body}</p>
          </div>
        ))}
      </section>

      <div className="rounded-2xl bg-indigo-600 p-8 text-center text-white shadow-lg mb-10">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold mb-3">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" /> Zero Server Exposure
        </div>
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

      <section>
        <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-3">
          Other ToolNest Comparisons
        </h2>
        <div className="flex flex-wrap gap-2.5">
          {otherComparisons.map((c) => (
            <Link
              key={c.slug}
              href={`/vs/${c.slug}`}
              className="rounded-full border border-slate-200 bg-white px-4 py-1.5 text-sm font-medium text-slate-700 hover:border-indigo-400 hover:text-indigo-700 transition-colors dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:text-indigo-400"
            >
              ToolNest vs {c.competitor}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
