"use client";
import { useState, useEffect } from "react";
import { ToolLayout } from "@/components/layout/ToolLayout";
import { FileUploader } from "@/components/ui/FileUploader";
import { Button } from "@/components/ui/Button";
import { getToolBySlug } from "@/lib/tools-registry";
import { downloadBlob, formatBytes } from "@/lib/utils";
import { Download } from "lucide-react";

const tool = getToolBySlug("webp-converter")!;

type TargetFormat = "image/webp" | "image/png" | "image/jpeg";

export function WebpConverterTool() {
  const [file, setFile] = useState<File | null>(null);
  const [targetFormat, setTargetFormat] = useState<TargetFormat>("image/webp");
  const [quality, setQuality] = useState(88);
  const [result, setResult] = useState<{ url: string; blob: Blob; ext: string } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (result?.url) URL.revokeObjectURL(result.url);
    };
  }, [result]);

  const handleConvert = async () => {
    if (!file) return;
    setLoading(true);
    setError(null);
    setResult((prev) => {
      if (prev?.url) URL.revokeObjectURL(prev.url);
      return null;
    });

    const srcUrl = URL.createObjectURL(file);
    try {
      const image = new Image();
      image.src = srcUrl;
      await new Promise<void>((resolve, reject) => {
        image.onload = () => resolve();
        image.onerror = () => reject(new Error("Invalid image"));
      });

      const canvas = document.createElement("canvas");
      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas unsupported");

      if (targetFormat === "image/jpeg") {
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
      ctx.drawImage(image, 0, 0);

      const blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob(resolve, targetFormat, quality / 100),
      );
      if (!blob) throw new Error("Conversion failed");

      const ext =
        targetFormat === "image/webp" ? "webp" : targetFormat === "image/png" ? "png" : "jpg";
      setResult({ url: URL.createObjectURL(blob), blob, ext });
    } catch {
      setError("Could not convert the image. Please try another file.");
    } finally {
      URL.revokeObjectURL(srcUrl);
      setLoading(false);
    }
  };

  return (
    <ToolLayout
      tool={tool}
      howToUse={[
        "Upload a WebP, PNG, or JPG image.",
        "Select your desired output format (WebP, PNG, or JPG) and quality.",
        "Click Convert and download your converted file.",
      ]}
      faqs={[
        {
          question: "Can I convert both to and from WebP?",
          answer: "Yes. Convert PNG/JPG images to smaller WebP files, or convert WebP images back into PNG or JPG for broader compatibility.",
        },
        {
          question: "Is my file uploaded anywhere?",
          answer: "No. Conversion runs completely inside your browser via HTML5 Canvas.",
        },
      ]}
    >
      <div className="space-y-4">
        <FileUploader
          accept="image/webp,image/png,image/jpeg,image/*"
          onFilesSelected={(files) => {
            const f = files[0] ?? null;
            setFile(f);
            setResult((prev) => {
              if (prev?.url) URL.revokeObjectURL(prev.url);
              return null;
            });
            if (f && (f.type === "image/webp" || f.name.toLowerCase().endsWith(".webp"))) {
              setTargetFormat("image/png");
            } else {
              setTargetFormat("image/webp");
            }
          }}
          label="Upload an image (WebP, PNG, or JPG)"
          hint="Supports bidirectional conversion in browser"
        />

        {file && (
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="webp-target" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Convert To
                </label>
                <select
                  id="webp-target"
                  value={targetFormat}
                  onChange={(e) => setTargetFormat(e.target.value as TargetFormat)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                >
                  <option value="image/webp">WebP (Modern &amp; Smallest)</option>
                  <option value="image/png">PNG (Lossless / Transparent)</option>
                  <option value="image/jpeg">JPG (Universal)</option>
                </select>
              </div>

              {targetFormat !== "image/png" && (
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <label htmlFor="webp-quality" className="font-medium text-slate-700 dark:text-slate-300">
                      Quality
                    </label>
                    <span className="font-semibold text-indigo-700 dark:text-indigo-400 tabular-nums">{quality}%</span>
                  </div>
                  <input
                    id="webp-quality"
                    type="range"
                    min={20}
                    max={100}
                    value={quality}
                    onChange={(e) => setQuality(Number(e.target.value))}
                    className="w-full accent-indigo-600 mt-2"
                  />
                </div>
              )}
            </div>

            <Button onClick={handleConvert} loading={loading} className="w-full">
              Convert Image
            </Button>
          </div>
        )}

        {error && (
          <p role="alert" className="text-sm text-red-600 dark:text-red-400">
            {error}
          </p>
        )}

        {result && file && (
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4 dark:border-emerald-800/40 dark:bg-emerald-950/20 text-center space-y-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={result.url} alt="Converted preview" className="mx-auto max-h-48 rounded-lg border border-slate-200 dark:border-slate-700" />
            <p className="text-xs font-medium text-slate-700 dark:text-slate-300 tabular-nums">
              {formatBytes(file.size)} → <strong className="text-emerald-700 dark:text-emerald-400">{formatBytes(result.blob.size)}</strong>
            </p>
            <Button
              onClick={() => {
                const base = file.name.replace(/\.[^.]+$/, "");
                downloadBlob(result.blob, `${base}.${result.ext}`);
              }}
            >
              <Download className="h-4 w-4" aria-hidden="true" /> Download {result.ext.toUpperCase()}
            </Button>
          </div>
        )}
      </div>
    </ToolLayout>
  );
}
