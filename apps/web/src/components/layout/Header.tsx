"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X, Wrench, Coffee, ChevronDown } from "lucide-react";
import { CATEGORIES } from "@/lib/tools-registry";
import { SearchBox } from "@/components/ui/SearchBox";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-sm dark:border-slate-700 dark:bg-slate-900/95">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-3">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-lg">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600">
              <Wrench className="h-4 w-4 text-white" aria-hidden="true" />
            </div>
            <span className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
              Tool<span className="text-indigo-600 dark:text-indigo-400">Nest</span>
            </span>
          </Link>

          {/* Desktop/Tablet search */}
          <SearchBox
            size="sm"
            placeholder="Search tools..."
            className="hidden sm:block flex-1 max-w-sm lg:max-w-md"
          />

          {/* Desktop Nav */}
          <nav
            className="hidden lg:flex items-center gap-1"
            aria-label="Main navigation"
          >
            {Object.entries(CATEGORIES)
              .slice(0, 5)
              .map(([key, cat]) => (
                <Link
                  key={key}
                  href={`/category/${key}`}
                  className="px-2.5 py-1.5 text-sm font-medium text-slate-700 hover:text-indigo-700 hover:bg-indigo-50 rounded-md transition-colors dark:text-slate-300 dark:hover:text-indigo-300 dark:hover:bg-indigo-950/40"
                >
                  {cat.label.replace(" Tools", "")}
                </Link>
              ))}
            <Link
              href="/all-tools"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-sm font-medium text-slate-700 hover:text-indigo-700 hover:bg-indigo-50 rounded-md transition-colors dark:text-slate-300 dark:hover:text-indigo-300 dark:hover:bg-indigo-950/40"
            >
              All Tools
            </Link>
            <Link
              href="/blog"
              className="px-2.5 py-1.5 text-sm font-medium text-slate-700 hover:text-indigo-700 hover:bg-indigo-50 rounded-md transition-colors dark:text-slate-300 dark:hover:text-indigo-300 dark:hover:bg-indigo-950/40"
            >
              Blog
            </Link>
            <Link
              href="/about"
              className="px-2.5 py-1.5 text-sm font-medium text-slate-700 hover:text-indigo-700 hover:bg-indigo-50 rounded-md transition-colors dark:text-slate-300 dark:hover:text-indigo-300 dark:hover:bg-indigo-950/40"
            >
              About
            </Link>
            <Link
              href="/support"
              className="ml-1 inline-flex items-center gap-1.5 rounded-full bg-amber-400 px-3.5 py-1.5 text-sm font-semibold text-slate-950 hover:bg-amber-300 transition-colors"
            >
              <Coffee className="h-3.5 w-3.5" aria-hidden="true" /> Support
            </Link>
            <div className="ml-1">
              <ThemeToggle />
            </div>
          </nav>

          {/* Compact tablet/mobile controls */}
          <div className="flex lg:hidden items-center gap-1.5">
            <Link
              href="/all-tools"
              className="hidden md:inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              All Tools <ChevronDown className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
            </Link>
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              className="rounded-md p-2 text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile / Tablet drawer */}
      {menuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900">
          <div className="px-4 py-3 space-y-1 max-h-[80vh] overflow-y-auto">
            <div className="mb-3 sm:hidden">
              <SearchBox size="sm" placeholder="Search tools..." />
            </div>

            <p className="px-3 pt-1 pb-1 text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
              Categories
            </p>
            <div className="grid grid-cols-2 gap-1">
              {Object.entries(CATEGORIES).map(([key, cat]) => (
                <Link
                  key={key}
                  href={`/category/${key}`}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-800 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <span aria-hidden="true">{cat.icon}</span>
                  <span>{cat.label}</span>
                </Link>
              ))}
            </div>

            <div className="my-2 border-t border-slate-100 dark:border-slate-800 pt-2 space-y-1">
              <Link
                href="/all-tools"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-800 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                All Tools
              </Link>
              <Link
                href="/blog"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-800 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                Blog &amp; Guides
              </Link>
              <Link
                href="/about"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-800 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                About
              </Link>
              <Link
                href="/support"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2 rounded-lg bg-amber-400 px-3 py-2.5 text-sm font-semibold text-slate-950 hover:bg-amber-300"
              >
                <Coffee className="h-4 w-4" aria-hidden="true" /> Support ToolNest
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
