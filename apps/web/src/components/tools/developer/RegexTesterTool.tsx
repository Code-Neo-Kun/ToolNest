"use client";
import { useState, useMemo } from "react";
import { ToolLayout } from "@/components/layout/ToolLayout";
import { getToolBySlug } from "@/lib/tools-registry";
import { AlertCircle } from "lucide-react";

const tool = getToolBySlug("regex-tester")!;

export function RegexTesterTool() {
  const [pattern, setPattern] = useState("[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}");
  const [flags, setFlags] = useState("g");
  const [text, setText] = useState("Contact us at hello@toolnest.app or support@example.com for help.");

  const { matches, error } = useMemo(() => {
    if (!pattern) return { matches: [] as { match: string; index: number }[], error: null };
    try {
      const regex = new RegExp(pattern, flags);
      const out: { match: string; index: number }[] = [];
      if (flags.includes("g")) {
        let m: RegExpExecArray | null;
        let guard = 0;
        while ((m = regex.exec(text)) !== null && guard < 1000) {
          guard++;
          out.push({ match: m[0], index: m.index });
          if (m[0].length === 0) regex.lastIndex++;
        }
      } else {
        const m = regex.exec(text);
        if (m) out.push({ match: m[0], index: m.index });
      }
      return { matches: out, error: null };
    } catch (err: unknown) {
      return { matches: [], error: err instanceof Error ? err.message : "Invalid Regular Expression" };
    }
  }, [pattern, flags, text]);

  return (
    <ToolLayout tool={tool}>
      <div className="space-y-5">
        <div className="grid gap-4 sm:grid-cols-4">
          <div className="sm:col-span-3">
            <label htmlFor="regex-pattern" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
              Regex Pattern
            </label>
            <input
              id="regex-pattern"
              type="text"
              value={pattern}
              onChange={(e) => setPattern(e.target.value)}
              placeholder="e.g. [0-9]+"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div>
            <label htmlFor="regex-flags" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
              Flags
            </label>
            <input
              id="regex-flags"
              type="text"
              value={flags}
              onChange={(e) => setFlags(e.target.value)}
              placeholder="g, i, m"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>

        {error && (
          <div role="alert" className="flex items-center gap-2 rounded-xl bg-rose-50 p-3 text-sm text-rose-700 dark:bg-rose-950/30 dark:text-rose-400">
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{error}</span>
          </div>
        )}

        <div>
          <label htmlFor="regex-text" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
            Test String
          </label>
          <textarea
            id="regex-text"
            rows={5}
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 font-mono text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-900">
          <div className="mb-2">
            <span className="font-bold text-xs uppercase tracking-wider text-slate-600 dark:text-slate-400">
              Matches Found: {matches.length}
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {matches.map((m, i) => (
              <span
                key={i}
                className="rounded-lg bg-indigo-100 px-2.5 py-1 font-mono text-xs font-semibold text-indigo-800 dark:bg-indigo-900/40 dark:text-indigo-300"
              >
                {m.match || "(empty)"} <span className="opacity-70">@{m.index}</span>
              </span>
            ))}
            {matches.length === 0 && (
              <span className="text-xs text-slate-600 dark:text-slate-400">No matches found</span>
            )}
          </div>
        </div>
      </div>
    </ToolLayout>
  );
}
