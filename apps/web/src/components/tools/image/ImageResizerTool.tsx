"use client";
import { useState, useRef, useEffect } from "react";
import { ToolLayout } from "@/components/layout/ToolLayout";
import { FileUploader } from "@/components/ui/FileUploader";
import { Button } from "@/components/ui/Button";
import { getToolBySlug } from "@/lib/tools-registry";
import { downloadBlob, formatBytes } from "@/lib/utils";
import { Download, ArrowLeftRight, AlertCircle } from "lucide-react";

const tool = getToolBySlug("image-resizer")!;

type Unit = "px" | "%" | "cm" | "mm" | "in";
type OutputFormat = "original" | "image/jpeg" | "image/png" | "image/webp";

interface Preset {
  label: string;
  w: number;
  h: number;
  unit: Unit;
  maxKb?: number;
}

const PRESETS: Preset[] = [
  { label: "Passport (3.5×4.5 cm)", w: 413, h: 531, unit: "px", maxKb: 100 },
  { label: "e-KYC / DSC (200×150)", w: 200, h: 150, unit: "px", maxKb: 30 },
  { label: "Signature (140×60)", w: 140, h: 60, unit: "px", maxKb: 20 },
  { label: "Instagram Square", w: 1080, h: 1080, unit: "px" },
  { label: "Story / Reel", w: 1080, h: 1920, unit: "px" },
  { label: "YouTube Thumb", w: 1280, h: 720, unit: "px" },
  { label: "OG Social Card", w: 1200, h: 630, unit: "px" },
];

function toPixels(val: number, unit: Unit, origPx: number, dpi: number): number {
  if (!Number.isFinite(val) || val <= 0) return 0;
  switch (unit) {
    case "px":
      return Math.round(val);
    case "%":
      return Math.max(1, Math.round((origPx * val) / 100));
    case "in":
      return Math.max(1, Math.round(val * dpi));
    case "cm":
      return Math.max(1, Math.round((val / 2.54) * dpi));
    case "mm":
      return Math.max(1, Math.round((val / 25.4) * dpi));
  }
}

function fromPixels(px: number, unit: Unit, origPx: number, dpi: number): string {
  if (!Number.isFinite(px) || px <= 0) return "";
  switch (unit) {
    case "px":
      return String(Math.round(px));
    case "%":
      return origPx > 0 ? String(Math.round((px / origPx) * 1000) / 10) : "100";
    case "in":
      return String(Math.round((px / dpi) * 100) / 100);
    case "cm":
      return String(Math.round(((px / dpi) * 2.54) * 100) / 100);
    case "mm":
      return String(Math.round(((px / dpi) * 25.4) * 10) / 10);
  }
}

async function encodeCanvasToTargetKb(
  canvas: HTMLCanvasElement,
  mime: string,
  baseQuality: number,
  targetKb: number | null,
): Promise<Blob | null> {
  const toBlob = (type: string, q: number) =>
    new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, type, q));

  if (!targetKb || targetKb <= 0 || mime === "image/png") {
    return toBlob(mime, baseQuality);
  }

  const targetBytes = targetKb * 1024;
  let low = 0.08;
  let high = Math.min(0.98, baseQuality);
  let best: Blob | null = await toBlob(mime, high);
  if (best && best.size <= targetBytes) return best;

  for (let i = 0; i < 7; i++) {
    const mid = (low + high) / 2;
    const candidate = await toBlob(mime, mid);
    if (!candidate) break;
    if (candidate.size <= targetBytes) {
      best = candidate;
      low = mid;
    } else {
      high = mid;
    }
  }
  if (best && best.size <= targetBytes) return best;
  return toBlob(mime, low);
}

export function ImageResizerTool() {
  const [file, setFile] = useState<File | null>(null);
  const [originalSize, setOriginalSize] = useState<{ w: number; h: number } | null>(null);
  const [unit, setUnit] = useState<Unit>("px");
  const [dpi, setDpi] = useState(300);
  const [widthVal, setWidthVal] = useState("");
  const [heightVal, setHeightVal] = useState("");
  const [keepAspect, setKeepAspect] = useState(true);
  const [outputFormat, setOutputFormat] = useState<OutputFormat>("original");
  const [quality, setQuality] = useState(90);
  const [targetKb, setTargetKb] = useState("");
  const [result, setResult] = useState<{ url: string; blob: Blob; w: number; h: number; ext: string } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    return () => {
      if (result?.url) URL.revokeObjectURL(result.url);
    };
  }, [result]);

  const handleFile = (files: File[]) => {
    const f = files[0];
    if (!f) return;
    setError(null);
    setResult((prev) => {
      if (prev?.url) URL.revokeObjectURL(prev.url);
      return null;
    });
    setFile(f);
    const objUrl = URL.createObjectURL(f);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(objUrl);
      const orig = { w: img.naturalWidth, h: img.naturalHeight };
      setOriginalSize(orig);
      setUnit("px");
      setWidthVal(String(orig.w));
      setHeightVal(String(orig.h));
    };
    img.onerror = () => {
      URL.revokeObjectURL(objUrl);
      setError("Could not read this image file. Please try a JPG, PNG, or WebP image.");
    };
    img.src = objUrl;
  };

  const switchUnit = (nextUnit: Unit) => {
    if (!originalSize || nextUnit === unit) {
      setUnit(nextUnit);
      return;
    }
    const curWpx = toPixels(Number(widthVal), unit, originalSize.w, dpi) || originalSize.w;
    const curHpx = toPixels(Number(heightVal), unit, originalSize.h, dpi) || originalSize.h;
    setUnit(nextUnit);
    setWidthVal(fromPixels(curWpx, nextUnit, originalSize.w, dpi));
    setHeightVal(fromPixels(curHpx, nextUnit, originalSize.h, dpi));
  };

  const handleWidthChange = (val: string) => {
    setWidthVal(val);
    if (keepAspect && originalSize && val) {
      const pxW = toPixels(Number(val), unit, originalSize.w, dpi);
      if (pxW > 0) {
        const pxH = Math.round(pxW * (originalSize.h / originalSize.w));
        setHeightVal(fromPixels(pxH, unit, originalSize.h, dpi));
      }
    }
  };

  const handleHeightChange = (val: string) => {
    setHeightVal(val);
    if (keepAspect && originalSize && val) {
      const pxH = toPixels(Number(val), unit, originalSize.h, dpi);
      if (pxH > 0) {
        const pxW = Math.round(pxH * (originalSize.w / originalSize.h));
        setWidthVal(fromPixels(pxW, unit, originalSize.w, dpi));
      }
    }
  };

  const applyPreset = (preset: Preset) => {
    setUnit(preset.unit);
    setWidthVal(String(preset.w));
    setHeightVal(String(preset.h));
    setKeepAspect(false);
    if (preset.maxKb) {
      setTargetKb(String(preset.maxKb));
      setOutputFormat("image/jpeg");
    }
  };

  const swapDimensions = () => {
    setWidthVal(heightVal);
    setHeightVal(widthVal);
  };

  const handleResize = () => {
    if (!file || !originalSize) return;
    const w = toPixels(Number(widthVal), unit, originalSize.w, dpi);
    const h = toPixels(Number(heightVal), unit, originalSize.h, dpi);
    if (!w || !h || w > 12000 || h > 12000) {
      setError("Please enter valid target dimensions between 1px and 12000px.");
      return;
    }

    setLoading(true);
    setError(null);
    const objUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = async () => {
      URL.revokeObjectURL(objUrl);
      try {
        const canvas = canvasRef.current!;
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        if (!ctx) throw new Error("Canvas unsupported");

        const resolvedMime =
          outputFormat === "original"
            ? file.type === "image/png" || file.type === "image/webp"
              ? file.type
              : "image/jpeg"
            : outputFormat;

        if (resolvedMime === "image/jpeg") {
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, w, h);
        } else {
          ctx.clearRect(0, 0, w, h);
        }

        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(img, 0, 0, w, h);

        const maxKbNum = targetKb ? Number(targetKb) : null;
        const blob = await encodeCanvasToTargetKb(canvas, resolvedMime, quality / 100, maxKbNum);
        if (!blob) throw new Error("Encoding failed");

        const ext =
          resolvedMime === "image/jpeg" ? "jpg" : resolvedMime === "image/webp" ? "webp" : "png";

        setResult((prev) => {
          if (prev?.url) URL.revokeObjectURL(prev.url);
          return { url: URL.createObjectURL(blob), blob, w, h, ext };
        });
      } catch {
        setError("Failed to resize image. Try smaller dimensions or another format.");
      } finally {
        setLoading(false);
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(objUrl);
      setLoading(false);
      setError("Could not process this image file.");
    };
    img.src = objUrl;
  };

  const targetPxPreview =
    originalSize && widthVal && heightVal
      ? {
          w: toPixels(Number(widthVal), unit, originalSize.w, dpi),
          h: toPixels(Number(heightVal), unit, originalSize.h, dpi),
        }
      : null;

  return (
    <ToolLayout
      tool={tool}
      howToUse={[
        "Upload a JPG, PNG, or WebP image.",
        "Pick a 1-click preset (Passport, e-KYC, Social) or choose your unit (px, %, cm, mm, in).",
        "Optionally choose an output format and maximum target file size in KB.",
        "Click Resize Image and download the crisp output.",
      ]}
      faqs={[
        {
          question: "Is my image uploaded to a server?",
          answer: "No. All resizing and target-KB compression runs locally in your browser using the HTML5 Canvas API.",
        },
        {
          question: "Can I resize in cm, mm, or inches for passport and exam forms?",
          answer: "Yes. Switch the unit selector to cm, mm, or in and set DPI (300 DPI for print/forms, 96 DPI for screens). You can also click the 1-click Passport or e-KYC presets.",
        },
        {
          question: "How do I resize an image under 50KB or 30KB?",
          answer: "Select JPG or WebP as the output format, enter 50 or 30 in the Optional Max File Size (KB) field, and click Resize Image.",
        },
      ]}
    >
      <canvas ref={canvasRef} className="hidden" />
      <FileUploader
        accept="image/jpeg,image/png,image/webp,image/*"
        onFilesSelected={handleFile}
        label="Drop an image to resize or click to browse"
        hint="Supports JPG, PNG, WebP — 100% processed locally"
      />

      {file && (
        <div className="mt-6 space-y-5">
          {originalSize && (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50 border border-slate-200 px-4 py-2.5 text-xs text-slate-700 dark:bg-slate-900 dark:border-slate-700 dark:text-slate-300">
              <span>
                Original: <strong className="tabular-nums">{originalSize.w} × {originalSize.h} px</strong> ({formatBytes(file.size)})
              </span>
              {targetPxPreview && (
                <span>
                  Output: <strong className="text-indigo-700 dark:text-indigo-400 tabular-nums">{targetPxPreview.w} × {targetPxPreview.h} px</strong>
                </span>
              )}
            </div>
          )}

          {/* Presets */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400 mb-2">
              Quick Presets
            </p>
            <div className="flex flex-wrap gap-1.5">
              {PRESETS.map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => applyPreset(p)}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:border-indigo-400 hover:bg-indigo-50 hover:text-indigo-700 transition-colors dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-indigo-300 cursor-pointer"
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {/* Unit switcher & DPI */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1 dark:border-slate-700 dark:bg-slate-900" role="group" aria-label="Dimension unit">
              {(["px", "%", "cm", "mm", "in"] as Unit[]).map((u) => (
                <button
                  key={u}
                  type="button"
                  onClick={() => switchUnit(u)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                    unit === u
                      ? "bg-indigo-600 text-white shadow-xs"
                      : "text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
                  }`}
                >
                  {u}
                </button>
              ))}
            </div>

            {(unit === "cm" || unit === "mm" || unit === "in") && (
              <div className="flex items-center gap-2 text-xs">
                <label htmlFor="resizer-dpi" className="font-medium text-slate-700 dark:text-slate-300">
                  DPI:
                </label>
                <select
                  id="resizer-dpi"
                  value={dpi}
                  onChange={(e) => setDpi(Number(e.target.value))}
                  className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                >
                  <option value={300}>300 DPI (Print / Forms)</option>
                  <option value={96}>96 DPI (Web / Screen)</option>
                  <option value={72}>72 DPI</option>
                </select>
              </div>
            )}
          </div>

          {/* Dimension Inputs */}
          <div className="flex flex-col sm:flex-row items-end gap-3">
            <div className="flex-1 w-full">
              <label htmlFor="resizer-width" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                Width ({unit})
              </label>
              <input
                id="resizer-width"
                type="number"
                step="any"
                value={widthVal}
                onChange={(e) => handleWidthChange(e.target.value)}
                min={0.1}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 tabular-nums"
              />
            </div>

            <button
              type="button"
              onClick={swapDimensions}
              aria-label="Swap width and height"
              title="Swap width and height"
              className="hidden sm:flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-700 cursor-pointer"
            >
              <ArrowLeftRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="flex-1 w-full">
              <label htmlFor="resizer-height" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                Height ({unit})
              </label>
              <input
                id="resizer-height"
                type="number"
                step="any"
                value={heightVal}
                onChange={(e) => handleHeightChange(e.target.value)}
                min={0.1}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 tabular-nums"
              />
            </div>
          </div>

          <label className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={keepAspect}
              onChange={(e) => setKeepAspect(e.target.checked)}
              className="accent-indigo-600 h-4 w-4"
            />
            Lock aspect ratio
          </label>

          {/* Format, Quality & Target KB */}
          <div className="grid gap-4 sm:grid-cols-3 pt-2 border-t border-slate-100 dark:border-slate-700/60">
            <div>
              <label htmlFor="resizer-format" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Output Format
              </label>
              <select
                id="resizer-format"
                value={outputFormat}
                onChange={(e) => setOutputFormat(e.target.value as OutputFormat)}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              >
                <option value="original">Same as original</option>
                <option value="image/jpeg">JPG / JPEG</option>
                <option value="image/png">PNG (Lossless)</option>
                <option value="image/webp">WebP (Smallest)</option>
              </select>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                <label htmlFor="resizer-quality">Quality</label>
                <span className="text-indigo-700 dark:text-indigo-400 tabular-nums">{quality}%</span>
              </div>
              <input
                id="resizer-quality"
                type="range"
                min={20}
                max={100}
                value={quality}
                onChange={(e) => setQuality(Number(e.target.value))}
                className="w-full accent-indigo-600 mt-1.5"
              />
            </div>

            <div>
              <label htmlFor="resizer-target-kb" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Max File Size (KB, optional)
              </label>
              <input
                id="resizer-target-kb"
                type="number"
                min={5}
                max={10000}
                placeholder="e.g. 50"
                value={targetKb}
                onChange={(e) => setTargetKb(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 tabular-nums"
              />
            </div>
          </div>

          <Button onClick={handleResize} loading={loading} className="w-full">
            Resize Image
          </Button>

          {error && (
            <div role="alert" className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-800/40 dark:bg-red-900/20 dark:text-red-300">
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}

          {result && (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 text-center dark:border-emerald-800/40 dark:bg-emerald-950/20 space-y-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={result.url} alt="Resized preview" className="mx-auto max-h-52 rounded-lg border border-slate-200 dark:border-slate-700" />
              <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-slate-700 dark:text-slate-300 tabular-nums">
                <span>Dimensions: <strong>{result.w} × {result.h} px</strong></span>
                <span>File Size: <strong className="text-emerald-700 dark:text-emerald-400">{formatBytes(result.blob.size)}</strong></span>
              </div>
              <Button
                onClick={() => {
                  const base = file.name.replace(/\.[^.]+$/, "");
                  downloadBlob(result.blob, `resized-${base}.${result.ext}`);
                }}
              >
                <Download className="h-4 w-4" aria-hidden="true" /> Download ({formatBytes(result.blob.size)})
              </Button>
            </div>
          )}
        </div>
      )}
    </ToolLayout>
  );
}
