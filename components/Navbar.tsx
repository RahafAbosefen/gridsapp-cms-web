"use client";

import Link from "next/link";
import { Globe, Moon, Sun } from "lucide-react";
import { useAppPreferences } from "@/components/AppPreferencesProvider";

export function Navbar() {
  const { isAr, toggleLang, darkMode, toggleDarkMode } = useAppPreferences();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 dark:border-[#27272A] bg-white/80 dark:bg-[#09090B]/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-linear-to-br from-blue-500 to-indigo-600 text-sm font-black text-white shadow-sm shadow-indigo-500/30">
            P
          </div>
          <span className="text-base font-bold tracking-tight text-slate-900 dark:text-white">
            ProgDev
          </span>
          <span className="hidden md:inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-[#27272A] bg-slate-100 dark:bg-[#111114] px-2.5 py-0.5 text-[11px] font-medium text-slate-600 dark:text-zinc-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Tech &amp; Dev Hub
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-zinc-400">
          <a
            href="#domains"
            className="hover:text-slate-900 dark:hover:text-white transition"
          >
            {isAr ? "الأدلة" : "Guides"}
          </a>
          <a
            href="#articles"
            className="hover:text-slate-900 dark:hover:text-white transition"
          >
            {isAr ? "المقالات" : "Articles"}
          </a>
          <a
            href="#metrics"
            className="hover:text-slate-900 dark:hover:text-white transition"
          >
            {isAr ? "الإحصائيات" : "Overview"}
          </a>
          <a
            href="#metrics"
            className="hover:text-slate-900 dark:hover:text-white transition"
          >
            {isAr ? "حالة النظام (99.9%)" : "System Status (99.9%)"}
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="https://github.com/RahafAbosefen"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="hidden sm:flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#111114] text-slate-600 dark:text-zinc-300 hover:border-slate-400 dark:hover:border-zinc-600 transition"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
            </svg>
          </a>

          <button
            type="button"
            onClick={toggleLang}
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#111114] px-3 text-xs font-semibold text-slate-700 dark:text-zinc-200 hover:border-slate-400 dark:hover:border-zinc-600 transition cursor-pointer"
          >
            <Globe className="h-3.5 w-3.5 text-indigo-400" />
            {isAr ? "EN" : "العربية"}
          </button>

          <button
            type="button"
            onClick={toggleDarkMode}
            aria-label="Toggle theme"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#111114] text-slate-600 dark:text-zinc-300 hover:border-slate-400 dark:hover:border-zinc-600 transition cursor-pointer"
          >
            {darkMode ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>

          <Link
            href="/admin"
            className="inline-flex h-9 items-center rounded-lg bg-linear-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 px-4 text-xs font-semibold text-white shadow-md shadow-indigo-500/25 transition"
          >
            {isAr ? "لوحة التحكم" : "Admin Portal"}
          </Link>
        </div>
      </div>
    </header>
  );
}
