"use client";
import { useState } from "react";
import { Code, Check, Copy, X } from "lucide-react";
import { SITE_URL } from "@/lib/site-config";

interface EmbedModalProps {
  toolSlug: string;
  toolName: string;
}

export function EmbedModal({ toolSlug, toolName }: EmbedModalProps) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const embedCode = `<iframe src="${SITE_URL}/tools/${toolSlug}" width="100%" height="640" style="border:1px solid #e2e8f0;border-radius:12px;" loading="lazy" title="${toolName} by ToolNest"></iframe>`;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(embedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-xs hover:border-indigo-300 hover:text-indigo-600 transition-colors dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:text-indigo-400 cursor-pointer"
      >
        <Code className="h-3.5 w-3.5" aria-hidden="true" /> Embed Widget
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="embed-dialog-title"
        >
          <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-700 dark:bg-slate-900">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4 dark:border-slate-800">
              <h3 id="embed-dialog-title" className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Code className="h-4 w-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" /> Embed {toolName}
              </h3>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close embed modal"
                className="rounded-lg p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <p className="mt-4 text-sm text-slate-600 dark:text-slate-400">
              Copy and paste this iframe snippet into your blog post, documentation, or web page.
            </p>

            <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-950">
              <pre className="overflow-x-auto text-xs font-mono text-slate-800 dark:text-slate-300 whitespace-pre-wrap break-all">
                {embedCode}
              </pre>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
              >
                Close
              </button>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow hover:bg-indigo-700 active:scale-95 transition-all cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" /> Copied!
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" /> Copy Code
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
