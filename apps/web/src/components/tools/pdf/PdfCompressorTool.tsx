"use client";
import { useState } from "react";
import { PDFDocument } from "pdf-lib";
import { ToolLayout } from "@/components/layout/ToolLayout";
import { FileUploader } from "@/components/ui/FileUploader";
import { Button } from "@/components/ui/Button";
import { getToolBySlug } from "@/lib/tools-registry";
import { formatBytes, downloadBlob } from "@/lib/utils";
import { Download, FileText, CheckCircle2, AlertCircle } from "lucide-react";

const tool = getToolBySlug("pdf-compressor")!;

export function PdfCompressorTool() {
  const [file, setFile] = useState<File | null>(null);
  const [stripMetadata, setStripMetadata] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{ blob: Blob; originalSize: number; newSize: number } | null>(null);

  const handleCompress = async () => {
    if (!file) return;
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const inputBytes = await file.arrayBuffer();
      const doc = await PDFDocument.load(inputBytes, { ignoreEncryption: true });

      if (stripMetadata) {
        doc.setTitle("");
        doc.setAuthor("");
        doc.setSubject("");
        doc.setKeywords([]);
        doc.setProducer("");
        doc.setCreator("");
      }

      const outBytes = await doc.save({
        useObjectStreams: true,
        addDefaultPage: false,
        updateFieldAppearances: false,
      });

      const outBlob = new Blob([outBytes], { type: "application/pdf" });
      setResult({
        blob: outBlob,
        originalSize: file.size,
        newSize: outBlob.size,
      });
    } catch {
      setError("Could not optimize this PDF. Make sure the file is a valid, unencrypted PDF.");
    } finally {
      setLoading(false);
    }
  };

  const savedPct =
    result && result.originalSize > 0
      ? Math.round((1 - result.newSize / result.originalSize) * 100)
      : 0;

  return (
    <ToolLayout tool={tool}>
      <div className="space-y-5">
        <FileUploader
          accept="application/pdf"
          onFilesSelected={(files) => {
            setFile(files[0] ?? null);
            setResult(null);
            setError(null);
          }}
          label="Drop your PDF here or click to browse"
          hint="Optimizes PDF object streams & metadata directly in your browser"
        />

        {file && (
          <div className="space-y-4">
            <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-900">
              <FileText className="h-6 w-6 text-red-600 dark:text-red-400 shrink-0" aria-hidden="true" />
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm text-slate-900 dark:text-slate-100 truncate">{file.name}</p>
                <p className="text-xs text-slate-600 dark:text-slate-400 tabular-nums">{formatBytes(file.size)}</p>
              </div>
            </div>

            <label className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={stripMetadata}
                onChange={(e) => setStripMetadata(e.target.checked)}
                className="accent-indigo-600 h-4 w-4"
              />
              Strip document metadata (author, producer, title) to save extra bytes
            </label>

            <Button onClick={handleCompress} loading={loading} className="w-full">
              Optimize &amp; Compress PDF
            </Button>

            {error && (
              <div role="alert" className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-800/40 dark:bg-red-900/20 dark:text-red-300">
                <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{error}</span>
              </div>
            )}

            {result && (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 dark:border-emerald-800/40 dark:bg-emerald-950/20 text-center space-y-3">
                <CheckCircle2 className="h-8 w-8 text-emerald-600 dark:text-emerald-400 mx-auto" aria-hidden="true" />
                <div>
                  <p className="font-bold text-slate-900 dark:text-white text-base">
                    {savedPct > 0 ? `PDF Optimized (Saved ${savedPct}%)` : "PDF Stream Re-packed"}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 tabular-nums">
                    Original: {formatBytes(result.originalSize)} → Output:{" "}
                    <strong className="text-emerald-700 dark:text-emerald-400">
                      {formatBytes(result.newSize)}
                    </strong>
                    {savedPct <= 0 && " (this PDF was already tightly compressed; structural streams were optimized)"}
                  </p>
                </div>
                <Button
                  onClick={() => downloadBlob(result.blob, `compressed-${file.name}`)}
                  className="w-full"
                >
                  <Download className="h-4 w-4" aria-hidden="true" /> Download PDF ({formatBytes(result.newSize)})
                </Button>
              </div>
            )}
          </div>
        )}
      </div>
    </ToolLayout>
  );
}
