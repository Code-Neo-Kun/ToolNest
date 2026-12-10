"use client";
import { useState } from "react";
import { ToolLayout } from "@/components/layout/ToolLayout";
import { CopyButton } from "@/components/ui/CopyButton";
import { getToolBySlug } from "@/lib/tools-registry";
import { ShieldCheck, AlertCircle, Clock } from "lucide-react";

const tool = getToolBySlug("jwt-decoder")!;

function decodeBase64Url(str: string) {
  let base64 = str.replace(/-/g, "+").replace(/_/g, "/");
  while (base64.length % 4) {
    base64 += "=";
  }
  return decodeURIComponent(
    atob(base64)
      .split("")
      .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
      .join(""),
  );
}

export function JwtDecoderTool() {
  const [token, setToken] = useState("");
  const [header, setHeader] = useState<string | null>(null);
  const [payload, setPayload] = useState<string | null>(null);
  const [expiryInfo, setExpiryInfo] = useState<{ label: string; expired: boolean } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleDecode = (inputToken: string) => {
    setToken(inputToken);
    setError(null);
    setExpiryInfo(null);
    if (!inputToken.trim()) {
      setHeader(null);
      setPayload(null);
      return;
    }

    try {
      const parts = inputToken.trim().split(".");
      if (parts.length < 2) {
        throw new Error("Invalid JWT format. A JWT must have header.payload.signature separated by dots.");
      }

      const decodedHeader = JSON.parse(decodeBase64Url(parts[0]));
      const decodedPayload = JSON.parse(decodeBase64Url(parts[1]));

      setHeader(JSON.stringify(decodedHeader, null, 2));
      setPayload(JSON.stringify(decodedPayload, null, 2));

      if (typeof decodedPayload.exp === "number") {
        const expMs = decodedPayload.exp * 1000;
        const expired = Date.now() > expMs;
        setExpiryInfo({
          label: `${expired ? "Expired" : "Expires"}: ${new Date(expMs).toUTCString()}`,
          expired,
        });
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to decode JWT token.");
      setHeader(null);
      setPayload(null);
    }
  };

  return (
    <ToolLayout tool={tool}>
      <div className="space-y-6">
        <div>
          <label htmlFor="jwt-input" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            Encoded JWT Token
          </label>
          <textarea
            id="jwt-input"
            rows={4}
            value={token}
            onChange={(e) => handleDecode(e.target.value)}
            placeholder="Paste your JWT token here (e.g. eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...)"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 font-mono text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {error && (
          <div role="alert" className="flex items-center gap-2 rounded-xl bg-rose-50 p-3.5 text-sm text-rose-700 dark:bg-rose-950/30 dark:text-rose-400">
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{error}</span>
          </div>
        )}

        {expiryInfo && (
          <div
            className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-semibold ${
              expiryInfo.expired
                ? "bg-rose-100 text-rose-800 dark:bg-rose-950/40 dark:text-rose-300"
                : "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300"
            }`}
          >
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{expiryInfo.label}</span>
          </div>
        )}

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-900">
            <div className="flex items-center justify-between mb-2">
              <span className="font-bold text-xs uppercase tracking-wider text-rose-700 dark:text-rose-400">
                Header: Algorithm &amp; Type
              </span>
              {header && <CopyButton text={header} size="sm" />}
            </div>
            <pre className="overflow-x-auto font-mono text-xs text-slate-800 dark:text-slate-200 whitespace-pre-wrap">
              {header || "// Decoded header will appear here"}
            </pre>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-900">
            <div className="flex items-center justify-between mb-2">
              <span className="font-bold text-xs uppercase tracking-wider text-indigo-700 dark:text-indigo-400">
                Payload: Claims
              </span>
              {payload && <CopyButton text={payload} size="sm" />}
            </div>
            <pre className="overflow-x-auto font-mono text-xs text-slate-800 dark:text-slate-200 whitespace-pre-wrap">
              {payload || "// Decoded payload will appear here"}
            </pre>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
          <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
          <span>100% browser-side decoding. Your auth tokens are never transmitted to any server.</span>
        </div>
      </div>
    </ToolLayout>
  );
}
