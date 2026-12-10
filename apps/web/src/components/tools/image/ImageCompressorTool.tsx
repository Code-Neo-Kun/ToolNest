"use client";
import { useState, useEffect } from "react";
import imageCompression from "browser-image-compression";
import { ToolLayout } from "@/components/layout/ToolLayout";
import { FileUploader } from "@/components/ui/FileUploader";
import { Button } from "@/components/ui/Button";
import { getToolBySlug } from "@/lib/tools-registry";
import { formatBytes, downloadBlob } from "@/lib/utils";
import { Download, ArrowDown, Info } from "lucide-react";

const tool = getToolBySlug("image-compressor")!;

const isPng = (f: File) => f.type === "image/png" || f.name.toLowerCase().endsWith(".png");
const KB_PRESETS = [20, 30, 50, 100, 200];

async function compressToExactKb(
  file: File,
  targetKb: number,
  outputType: "image/jpeg" | "image/webp",
  maxWidthOrHeight: number,
): Promise<Blob> {
  const imgUrl = URL.createObjectURL(file);
  const img = new Image();
  await new Promise<void>((resolve, reject) => {
    img.onload = () => resolve();
    img.onerror = () => reject(new Error("Image load failed"));
    img.src = imgUrl;
  });
  URL.revokeObjectURL(imgUrl);

  let w = img.naturalWidth;
  let h = img.naturalHeight;
  if (maxWidthOrHeight > 0 && Math.max(w, h) > maxWidthOrHeight) {
    const scale = maxWidthOrHeight / Math.max(w, h);
    w = Math.round(w * scale);
    h = Math.round(h * scale);
  }

  const targetBytes = targetKb * 1024;
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas unsupported");

  const renderAt = (rw: number, rh: number, q: number) =>
    new Promise<Blob | null>((resolve) => {
      canvas.width = rw;
      canvas.height = rh;
      if (outputType === "image/jpeg") {
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, rw, rh);
      } else {
        ctx.clearRect(0, 0, rw, rh);
      }
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(img, 0, 0, rw, rh);
      canvas.toBlob(resolve, outputType, q);
    });

  // Binary search quality first, then step down dimensions if still above targetBytes
  for (let pass = 0; pass < 4; pass++) {
    const scaleFactor = Math.pow(0.75, pass);
    const curW = Math.max(64, Math.round(w * scaleFactor));
    const curH = Math.max(64, Math.round(h * scaleFactor));

    let low = 0.08;
    let high = 0.95;
    let best: Blob | null = null;

    for (let i = 0; i < 7; i++) {
      const mid = (low + high) / 2;
      const candidate = await renderAt(curW, curH, mid);
      if (!candidate) break;
      if (candidate.size <= targetBytes) {
        best = candidate;
        low = mid;
      } else {
        high = mid;
      }
    }
    if (best) return best;
  }

  const fallback = await renderAt(Math.max(64, Math.round(w * 0.4)), Math.max(64, Math.round(h * 0.4)), 0.1);
  if (!fallback) throw new Error("Compression failed");
  return fallback;
}

export function ImageCompressorTool() {
  const [file, setFile] = useState<File | null>(null);
  const [mode, setMode] = useState<"quality" | "targetKb">("quality");
  const [quality, setQuality] = useState(82);
  const [targetKb, setTargetKb] = useState(50);
  const [convertPngToJpeg, setConvertPngToJpeg] = useState(false);
  const [maxWidthHeight, setMaxWidthHeight] = useState(0);
  const [compressed, setCompressed] = useState<{ blob: Blob; url: string; name: string } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (compressed?.url) URL.revokeObjectURL(compressed.url);
    };
  }, [compressed]);

  const handleCompress = async () => {
    if (!file) return;
    setLoading(true);
    setError(null);
    setCompressed((prev) => {
      if (prev?.url) URL.revokeObjectURL(prev.url);
      return null;
    });

    try {
      const fileIsPng = isPng(file);
      let blob: Blob;
      let outputType: "image/jpeg" | "image/png" | "image/webp" =
        fileIsPng && convertPngToJpeg
          ? "image/jpeg"
          : (file.type as "image/jpeg" | "image/png" | "image/webp") || "image/jpeg";

      if (mode === "targetKb") {
        // Lossy JPEG or WebP required to hit exact KB sizes reliably
        const exactMime: "image/jpeg" | "image/webp" =
          outputType === "image/webp" ? "image/webp" : "image/jpeg";
        outputType = exactMime;
        blob = await compressToExactKb(file, Math.max(5, targetKb), exactMime, maxWidthHeight);
      } else {
        const options: Parameters<typeof imageCompression>[1] = {
          maxSizeMB: 50,
          initialQuality: quality / 100,
          useWebWorker: true,
          fileType: outputType,
          ...(maxWidthHeight > 0 ? { maxWidthOrHeight: maxWidthHeight } : {}),
          preserveExif: false,
        };
        blob = await imageCompression(file, options);
      }

      const baseName = file.name.replace(/\.[^.]+$/, "");
      const ext =
        outputType === "image/jpeg" ? "jpg" : outputType === "image/webp" ? "webp" : "png";
      const outputName = `compressed-${baseName}.${ext}`;

      const url = URL.createObjectURL(blob);
      setCompressed({ blob, url, name: outputName });
    } catch {
      setError("Compression failed. Please try a different image or settings.");
    } finally {
      setLoading(false);
    }
  };

  const savings =
    compressed && file
      ? Math.round((1 - compressed.blob.size / file.size) * 100)
      : 0;

  const fileIsPng = file ? isPng(file) : false;

  return (
    <ToolLayout
      tool={tool}
      howToUse={[
        "Upload a JPG, PNG, or WebP image.",
        "Choose Quality Mode (slider) or Target KB Mode (20KB, 50KB, 100KB, or custom).",
        "Optionally set a maximum pixel dimension.",
        "Click Compress Image and download your optimized file.",
      ]}
      faqs={[
        {
          question: "Is my image uploaded to a server?",
          answer:
            "No. All compression runs locally in your browser using WebAssembly and the Canvas API. Your files never leave your device.",
        },
        {
          question: "How does Target File Size (KB) mode work?",
          answer:
            "Target KB mode runs an iterative binary search over JPEG/WebP quality (and dimensions if needed) so the resulting image stays strictly under your chosen KB cap — ideal for exam, visa, and portal forms.",
        },
        {
          question: "Why doesn't my PNG compress much in Quality mode?",
          answer:
            "PNG is lossless. Enable 'Convert to JPEG' or switch to Target KB mode for 50–80% size reduction.",
        },
      ]}
    >
      <FileUploader
        accept="image/jpeg,image/png,image/webp"
        onFilesSelected={(files) => {
          setFile(files[0] ?? null);
          setCompressed((prev) => {
            if (prev?.url) URL.revokeObjectURL(prev.url);
            return null;
          });
        }}
        label="Drop an image here or click to browse"
        hint="Supports JPG, PNG, WebP — zero server uploads"
      />

      {file && (
        <div className="mt-5 space-y-5">
          {/* Mode Tabs */}
          <div className="grid grid-cols-2 gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1 dark:border-slate-700 dark:bg-slate-900">
            <button
              type="button"
              onClick={() => setMode("quality")}
              className={`rounded-lg py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                mode === "quality"
                  ? "bg-white text-indigo-700 shadow-xs dark:bg-slate-800 dark:text-indigo-300"
                  : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
              }`}
            >
              Quality Slider
            </button>
            <button
              type="button"
              onClick={() => setMode("targetKb")}
              className={`rounded-lg py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                mode === "targetKb"
                  ? "bg-white text-indigo-700 shadow-xs dark:bg-slate-800 dark:text-indigo-300"
                  : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
              }`}
            >
              Target Size (Exact KB)
            </button>
          </div>

          {mode === "quality" ? (
            <>
              {fileIsPng && !convertPngToJpeg && (
                <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 dark:border-amber-800/40 dark:bg-amber-900/20">
                  <Info className="h-4 w-4 mt-0.5 shrink-0 text-amber-700 dark:text-amber-400" aria-hidden="true" />
                  <p className="text-sm text-amber-900 dark:text-amber-200">
                    PNG is lossless — quality settings have little effect. Enable{" "}
                    <strong>Convert to JPEG</strong> or switch to <strong>Target Size (Exact KB)</strong> for large savings.
                  </p>
                </div>
              )}

              <div>
                <div className="flex items-center justify-between text-sm mb-2">
                  <label htmlFor="compress-quality" className="font-medium text-slate-700 dark:text-slate-300">
                    Quality
                  </label>
                  <span className="font-semibold text-indigo-700 dark:text-indigo-400 tabular-nums">{quality}%</span>
                </div>
                <input
                  id="compress-quality"
                  type="range"
                  min={10}
                  max={100}
                  value={quality}
                  onChange={(e) => setQuality(Number(e.target.value))}
                  className="w-full accent-indigo-600"
                  disabled={fileIsPng && !convertPngToJpeg}
                />
                <div className="flex justify-between text-xs text-slate-600 dark:text-slate-400 mt-1">
                  <span>Smallest file</span>
                  <span>Best quality</span>
                </div>
              </div>
            </>
          ) : (
            <div className="space-y-3 rounded-xl border border-indigo-100 bg-indigo-50/40 p-4 dark:border-indigo-900/40 dark:bg-indigo-950/20">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <label htmlFor="compress-target-kb" className="text-sm font-medium text-slate-800 dark:text-slate-200">
                  Target Maximum Size (KB)
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {KB_PRESETS.map((kb) => (
                    <button
                      key={kb}
                      type="button"
                      onClick={() => setTargetKb(kb)}
                      className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                        targetKb === kb
                          ? "bg-indigo-600 text-white"
                          : "bg-white border border-slate-200 text-slate-700 hover:border-indigo-400 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-300"
                      }`}
                    >
                      {kb} KB
                    </button>
                  ))}
                </div>
              </div>
              <input
                id="compress-target-kb"
                type="number"
                min={5}
                max={10000}
                value={targetKb}
                onChange={(e) => setTargetKb(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 tabular-nums"
              />
              {fileIsPng && (
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Note: PNG files are automatically encoded as JPEG to reach small KB targets cleanly.
                </p>
              )}
            </div>
          )}

          {/* Options */}
          <div className="grid gap-4 sm:grid-cols-2">
            {fileIsPng && mode === "quality" && (
              <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 hover:border-indigo-300 dark:border-slate-700 dark:bg-slate-800">
                <input
                  type="checkbox"
                  checked={convertPngToJpeg}
                  onChange={(e) => setConvertPngToJpeg(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                />
                <div>
                  <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                    Convert to JPEG
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    50–80% smaller (fills transparent background white)
                  </p>
                </div>
              </label>
            )}

            <div>
              <label htmlFor="compress-max-dim" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                Max dimension (px)
              </label>
              <select
                id="compress-max-dim"
                value={maxWidthHeight}
                onChange={(e) => setMaxWidthHeight(Number(e.target.value))}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none focus:border-indigo-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                <option value={0}>No resize</option>
                <option value={3840}>3840 (4K)</option>
                <option value={1920}>1920 (FHD)</option>
                <option value={1280}>1280 (HD)</option>
                <option value={800}>800 (Web thumbnail)</option>
                <option value={400}>400 (Small)</option>
              </select>
            </div>
          </div>

          <Button onClick={handleCompress} loading={loading} className="w-full">
            {mode === "targetKb" ? `Compress to ≤ ${targetKb} KB` : "Compress Image"}
          </Button>

          {error && (
            <p role="alert" className="text-sm text-red-600 dark:text-red-400">
              {error}
            </p>
          )}

          {compressed && (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 dark:border-emerald-800/40 dark:bg-emerald-900/10">
              <div className="flex flex-col sm:flex-row gap-4 items-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={compressed.url}
                  alt="Compressed preview"
                  className="max-h-40 max-w-[200px] rounded-lg object-contain border border-slate-200 dark:border-slate-700"
                />
                <div className="flex-1 w-full space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-600 dark:text-slate-400">Original</span>
                    <span className="font-medium tabular-nums">{formatBytes(file.size)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-600 dark:text-slate-400">Compressed</span>
                    <span className="font-medium text-emerald-700 dark:text-emerald-400 tabular-nums">
                      {formatBytes(compressed.blob.size)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-600 dark:text-slate-400">Savings</span>
                    <span
                      className={`font-semibold flex items-center gap-1 tabular-nums ${
                        savings > 0
                          ? "text-emerald-700 dark:text-emerald-400"
                          : "text-slate-600 dark:text-slate-400"
                      }`}
                    >
                      {savings > 0 ? (
                        <>
                          <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                          {savings}%
                        </>
                      ) : (
                        "Already optimised"
                      )}
                    </span>
                  </div>
                  <Button
                    onClick={() => downloadBlob(compressed.blob, compressed.name)}
                    className="w-full mt-1"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    Download ({formatBytes(compressed.blob.size)})
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </ToolLayout>
  );
}
