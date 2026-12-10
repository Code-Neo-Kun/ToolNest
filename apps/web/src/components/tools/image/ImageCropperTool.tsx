"use client";
import { useState, useEffect } from "react";
import { ToolLayout } from "@/components/layout/ToolLayout";
import { FileUploader } from "@/components/ui/FileUploader";
import { Button } from "@/components/ui/Button";
import { getToolBySlug } from "@/lib/tools-registry";
import { downloadBlob, formatBytes } from "@/lib/utils";
import { Download, RotateCw, FlipHorizontal2, AlertCircle } from "lucide-react";

const tool = getToolBySlug("image-cropper")!;

type AspectPreset = "free" | "1:1" | "4:3" | "16:9" | "passport";

const ASPECT_RATIOS: { id: AspectPreset; label: string; ratio: number | null }[] = [
  { id: "free", label: "Free", ratio: null },
  { id: "1:1", label: "1:1 Square", ratio: 1 },
  { id: "4:3", label: "4:3", ratio: 4 / 3 },
  { id: "16:9", label: "16:9", ratio: 16 / 9 },
  { id: "passport", label: "Passport (35:45)", ratio: 35 / 45 },
];

export function ImageCropperTool() {
  const [file, setFile] = useState<File | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [naturalSize, setNaturalSize] = useState<{ w: number; h: number } | null>(null);
  const [cropX, setCropX] = useState(0);
  const [cropY, setCropY] = useState(0);
  const [cropW, setCropW] = useState(300);
  const [cropH, setCropH] = useState(300);
  const [aspect, setAspect] = useState<AspectPreset>("free");
  const [rotation, setRotation] = useState(0);
  const [flipX, setFlipX] = useState(false);
  const [outputMime, setOutputMime] = useState<"original" | "image/jpeg" | "image/png" | "image/webp">("original");
  const [previewResult, setPreviewResult] = useState<{ url: string; blob: Blob } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (imageUrl) URL.revokeObjectURL(imageUrl);
    };
  }, [imageUrl]);

  useEffect(() => {
    return () => {
      if (previewResult?.url) URL.revokeObjectURL(previewResult.url);
    };
  }, [previewResult]);

  const loadImage = (selected: File) => {
    setError(null);
    setPreviewResult((prev) => {
      if (prev?.url) URL.revokeObjectURL(prev.url);
      return null;
    });
    const url = URL.createObjectURL(selected);
    const img = new Image();
    img.onload = () => {
      setImageUrl((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return url;
      });
      setNaturalSize({ w: img.naturalWidth, h: img.naturalHeight });
      const initW = Math.round(img.naturalWidth * 0.8);
      const initH = Math.round(img.naturalHeight * 0.8);
      setCropX(Math.round((img.naturalWidth - initW) / 2));
      setCropY(Math.round((img.naturalHeight - initH) / 2));
      setCropW(initW);
      setCropH(initH);
      setRotation(0);
      setFlipX(false);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      setError("Failed to load image. Please upload a valid JPG, PNG, or WebP file.");
    };
    img.src = url;
  };

  const applyAspect = (next: AspectPreset) => {
    setAspect(next);
    const preset = ASPECT_RATIOS.find((a) => a.id === next);
    if (preset?.ratio && naturalSize) {
      const targetH = Math.min(naturalSize.h, Math.round(cropW / preset.ratio));
      const targetW = Math.min(naturalSize.w, Math.round(targetH * preset.ratio));
      setCropW(targetW);
      setCropH(targetH);
    }
  };

  const handleCrop = async () => {
    if (!file || !imageUrl || !naturalSize) return;
    setLoading(true);
    setError(null);
    try {
      const image = new Image();
      image.src = imageUrl;
      await new Promise<void>((resolve, reject) => {
        image.onload = () => resolve();
        image.onerror = () => reject(new Error("Image load failed"));
      });

      // First render transformed (rotated/flipped) image onto an offscreen canvas
      const swapDims = rotation % 180 !== 0;
      const transW = swapDims ? image.naturalHeight : image.naturalWidth;
      const transH = swapDims ? image.naturalWidth : image.naturalHeight;
      const transCanvas = document.createElement("canvas");
      transCanvas.width = transW;
      transCanvas.height = transH;
      const tCtx = transCanvas.getContext("2d");
      if (!tCtx) throw new Error("Canvas unsupported");

      tCtx.translate(transW / 2, transH / 2);
      tCtx.rotate((rotation * Math.PI) / 180);
      if (flipX) tCtx.scale(-1, 1);
      tCtx.drawImage(image, -image.naturalWidth / 2, -image.naturalHeight / 2);

      const safeX = Math.max(0, Math.min(cropX, transW - 1));
      const safeY = Math.max(0, Math.min(cropY, transH - 1));
      const safeW = Math.max(1, Math.min(cropW, transW - safeX));
      const safeH = Math.max(1, Math.min(cropH, transH - safeY));

      const outCanvas = document.createElement("canvas");
      outCanvas.width = safeW;
      outCanvas.height = safeH;
      const oCtx = outCanvas.getContext("2d");
      if (!oCtx) throw new Error("Canvas unsupported");

      const mime =
        outputMime === "original"
          ? file.type === "image/png" || file.type === "image/webp"
            ? file.type
            : "image/jpeg"
          : outputMime;

      if (mime === "image/jpeg") {
        oCtx.fillStyle = "#ffffff";
        oCtx.fillRect(0, 0, safeW, safeH);
      }

      oCtx.imageSmoothingEnabled = true;
      oCtx.imageSmoothingQuality = "high";
      oCtx.drawImage(transCanvas, safeX, safeY, safeW, safeH, 0, 0, safeW, safeH);

      const blob = await new Promise<Blob | null>((resolve) => outCanvas.toBlob(resolve, mime, 0.92));
      if (!blob) throw new Error("Failed to encode cropped image.");

      setPreviewResult((prev) => {
        if (prev?.url) URL.revokeObjectURL(prev.url);
        return { url: URL.createObjectURL(blob), blob };
      });
    } catch {
      setError("Failed to crop image. Please verify crop coordinates and try again.");
    } finally {
      setLoading(false);
    }
  };

  const effW = naturalSize ? (rotation % 180 !== 0 ? naturalSize.h : naturalSize.w) : 1;
  const effH = naturalSize ? (rotation % 180 !== 0 ? naturalSize.w : naturalSize.h) : 1;

  return (
    <ToolLayout
      tool={tool}
      howToUse={[
        "Upload a JPG, PNG, or WebP photo.",
        "Choose an aspect ratio preset (1:1, 4:3, 16:9, Passport) or set Free dimensions.",
        "Optionally rotate 90° or flip horizontally, then fine-tune X, Y, Width, and Height.",
        "Click Crop Image and download your result.",
      ]}
      faqs={[
        {
          question: "Can I crop non-square or passport aspect ratios?",
          answer: "Yes. Pick Free, 1:1, 4:3, 16:9, or Passport (35:45) and adjust exact pixel coordinates with a live crop-box preview.",
        },
        {
          question: "Are my images uploaded anywhere?",
          answer: "No. Cropping, rotation, and flipping run completely inside your browser via HTML5 Canvas.",
        },
      ]}
    >
      <div className="space-y-5">
        <FileUploader
          accept="image/jpeg,image/png,image/webp,image/*"
          onFilesSelected={(files) => {
            const selected = files[0] ?? null;
            setFile(selected);
            if (selected) loadImage(selected);
          }}
          label="Upload an image to crop"
          hint="JPG, PNG or WebP — 100% browser-side"
        />

        {naturalSize && imageUrl && (
          <>
            {/* Aspect Presets + Transform Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5" role="group" aria-label="Aspect ratio presets">
                {ASPECT_RATIOS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => applyAspect(item.id)}
                    className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      aspect === item.id
                        ? "bg-indigo-600 text-white"
                        : "border border-slate-200 bg-slate-50 text-slate-700 hover:border-indigo-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setRotation((r) => (r + 90) % 360)}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 cursor-pointer"
                >
                  <RotateCw className="h-3.5 w-3.5" aria-hidden="true" /> Rotate 90°
                </button>
                <button
                  type="button"
                  onClick={() => setFlipX((f) => !f)}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 cursor-pointer"
                >
                  <FlipHorizontal2 className="h-3.5 w-3.5" aria-hidden="true" /> Flip
                </button>
              </div>
            </div>

            {/* Coordinates */}
            <div className="grid gap-3 grid-cols-2 sm:grid-cols-5">
              <div>
                <label htmlFor="crop-x" className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  X (px)
                </label>
                <input
                  id="crop-x"
                  type="number"
                  min={0}
                  max={effW - 1}
                  value={cropX}
                  onChange={(e) => setCropX(Math.max(0, Number(e.target.value)))}
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 tabular-nums"
                />
              </div>
              <div>
                <label htmlFor="crop-y" className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Y (px)
                </label>
                <input
                  id="crop-y"
                  type="number"
                  min={0}
                  max={effH - 1}
                  value={cropY}
                  onChange={(e) => setCropY(Math.max(0, Number(e.target.value)))}
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 tabular-nums"
                />
              </div>
              <div>
                <label htmlFor="crop-w" className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Width (px)
                </label>
                <input
                  id="crop-w"
                  type="number"
                  min={1}
                  max={effW}
                  value={cropW}
                  onChange={(e) => {
                    const nextW = Math.max(1, Number(e.target.value));
                    setCropW(nextW);
                    const preset = ASPECT_RATIOS.find((a) => a.id === aspect);
                    if (preset?.ratio) setCropH(Math.max(1, Math.round(nextW / preset.ratio)));
                  }}
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 tabular-nums"
                />
              </div>
              <div>
                <label htmlFor="crop-h" className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Height (px)
                </label>
                <input
                  id="crop-h"
                  type="number"
                  min={1}
                  max={effH}
                  value={cropH}
                  onChange={(e) => {
                    const nextH = Math.max(1, Number(e.target.value));
                    setCropH(nextH);
                    const preset = ASPECT_RATIOS.find((a) => a.id === aspect);
                    if (preset?.ratio) setCropW(Math.max(1, Math.round(nextH * preset.ratio)));
                  }}
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 tabular-nums"
                />
              </div>
              <div>
                <label htmlFor="crop-format" className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Format
                </label>
                <select
                  id="crop-format"
                  value={outputMime}
                  onChange={(e) => setOutputMime(e.target.value as typeof outputMime)}
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                >
                  <option value="original">Original</option>
                  <option value="image/jpeg">JPG</option>
                  <option value="image/png">PNG</option>
                  <option value="image/webp">WebP</option>
                </select>
              </div>
            </div>

            {/* Source Preview with visual crop guide */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-900">
              <div className="flex items-center justify-between text-xs font-medium text-slate-600 dark:text-slate-400 mb-2">
                <span>Live Crop Area Overlay</span>
                <span className="tabular-nums">Source: {effW} × {effH} px</span>
              </div>
              <div className="relative mx-auto w-fit max-w-full overflow-hidden rounded-lg">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={imageUrl}
                  alt="Source preview"
                  style={{
                    transform: `rotate(${rotation}deg) scaleX(${flipX ? -1 : 1})`,
                  }}
                  className="max-h-72 w-auto object-contain block"
                />
                {rotation % 180 === 0 && !flipX && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute border-2 border-indigo-500 bg-indigo-500/15 shadow-[0_0_0_9999px_rgba(15,23,42,0.45)]"
                    style={{
                      left: `${Math.min(100, (cropX / effW) * 100)}%`,
                      top: `${Math.min(100, (cropY / effH) * 100)}%`,
                      width: `${Math.min(100, (cropW / effW) * 100)}%`,
                      height: `${Math.min(100, (cropH / effH) * 100)}%`,
                    }}
                  />
                )}
              </div>
            </div>

            <Button onClick={handleCrop} loading={loading} className="w-full">
              Crop Image
            </Button>
          </>
        )}

        {error && (
          <div role="alert" className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-800/40 dark:bg-red-900/20 dark:text-red-300">
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{error}</span>
          </div>
        )}

        {previewResult && (
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4 dark:border-emerald-800/40 dark:bg-emerald-950/20 text-center space-y-3">
            <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Cropped Result ({formatBytes(previewResult.blob.size)})
            </p>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={previewResult.url}
              alt="Cropped result"
              className="mx-auto max-h-64 rounded-lg border border-slate-200 dark:border-slate-700 object-contain"
            />
            <Button
              onClick={() => {
                const base = file?.name.replace(/\.[^.]+$/, "") || "image";
                const ext =
                  outputMime === "image/jpeg"
                    ? "jpg"
                    : outputMime === "image/png"
                      ? "png"
                      : outputMime === "image/webp"
                        ? "webp"
                        : file?.name.split(".").pop() || "png";
                downloadBlob(previewResult.blob, `cropped-${base}.${ext}`);
              }}
            >
              <Download className="h-4 w-4" aria-hidden="true" /> Download Cropped Image
            </Button>
          </div>
        )}
      </div>
    </ToolLayout>
  );
}
