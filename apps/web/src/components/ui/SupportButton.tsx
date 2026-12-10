"use client";
import Link from "next/link";
import { Coffee } from "lucide-react";
import { useState } from "react";

export function SupportFloatingButton() {
  const [hovered, setHovered] = useState(false);

  return (
    <Link
      href="/support"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-label="Support ToolNest"
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-amber-400 px-3.5 py-3 font-semibold text-slate-950 shadow-lg hover:bg-amber-300 active:scale-95 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2"
      style={{ boxShadow: "0 4px 20px rgba(245,158,11,0.35)" }}
    >
      <Coffee className="h-5 w-5 shrink-0 text-slate-950" aria-hidden="true" />
      <span
        className="overflow-hidden whitespace-nowrap text-sm transition-all duration-200"
        style={{
          maxWidth: hovered ? "130px" : "0px",
          opacity: hovered ? 1 : 0,
        }}
      >
        Support ToolNest
      </span>
    </Link>
  );
}
