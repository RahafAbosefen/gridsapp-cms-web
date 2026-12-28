"use client";

import { useEffect, useState } from "react";
import {
  Search,
  Sparkles,
  Database,
  Container,
  Atom,
  Activity,
} from "lucide-react";
import CommandPalette from "@/components/CommandPalette";
import type { Post, Category } from "@/lib/api";

interface HeroSectionProps {
  isAr: boolean;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  posts: Post[];
  categories?: Category[];
}

const marqueeItems = [
  "LARAVEL 11 API",
  "NEXT.JS 16",
  "TYPESCRIPT",
  "TAILWIND CSS",
  "SYSTEM DESIGN",
  "REST & SANCTUM",
  "CLEAN ARCHITECTURE",
  "DEVOPS",
  "DOCKER",
];

export default function HeroSection({
  isAr,
  searchQuery,
  onSearchChange,
  posts,
  categories = [],
}: HeroSectionProps) {
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      <section className="relative overflow-hidden bg-[#F8FAFC] text-slate-900 dark:bg-[#06060B] dark:text-white transition-colors duration-200">
        {/* Grid Background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.08] dark:opacity-[0.18]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(100,116,139,0.28) 1px, transparent 1px), linear-gradient(to bottom, rgba(100,116,139,0.28) 1px, transparent 1px)",
            backgroundSize: "38px 38px",
          }}
        />

        {/* Ambient Glow Orbs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 start-1/4 h-80 w-80 rounded-full bg-indigo-500/15 dark:bg-indigo-600/25 blur-[120px] animate-float-slow"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/3 end-1/4 h-72 w-72 rounded-full bg-sky-400/15 dark:bg-sky-500/20 blur-[120px] animate-float-delayed"
        />

        {/* Full-width Hero Wrapper */}
        <div className="relative w-full px-4 sm:px-6 pt-20 pb-24 lg:pt-24 lg:pb-24">
          {/* LEFT FLOATING ELEMENTS */}
          <div
            dir="ltr"
            aria-hidden="true"
            className="hidden xl:block pointer-events-none"
          >
            {/* React Badge */}
            <div className="animate-float absolute left-10 2xl:left-24 top-16 -rotate-3 inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-white/10 bg-white/85 dark:bg-[#11131F]/80 px-3 py-1.5 text-xs font-semibold text-sky-600 dark:text-sky-300 shadow-lg backdrop-blur-md">
              <Atom className="h-3.5 w-3.5 text-sky-500 dark:text-sky-400" />
              <span>React</span>
            </div>

            {/* Code Snippet Card */}
            <div className="animate-float-delayed absolute left-6 2xl:left-16 top-1/2 -translate-y-1/2 -rotate-3 rounded-xl border border-indigo-200 dark:border-indigo-400/20 bg-white/90 dark:bg-[#0D101B]/85 px-4 py-3 shadow-lg dark:shadow-[0_0_30px_rgba(99,102,241,0.15)] backdrop-blur-md">
              <code className="font-mono text-xs">
                <span className="text-indigo-600 dark:text-indigo-400">
                  const
                </span>{" "}
                <span className="text-sky-600 dark:text-sky-300">api</span>{" "}
                <span className="text-slate-400 dark:text-zinc-400">=</span>{" "}
                <span className="text-purple-600 dark:text-purple-400">
                  new
                </span>{" "}
                <span className="text-amber-600 dark:text-amber-300">
                  LaravelClient
                </span>
                <span className="text-slate-600 dark:text-zinc-300">();</span>
              </code>
            </div>

            {/* SQL Badge */}
            <div className="animate-float-slow absolute left-28 2xl:left-44 bottom-20 rotate-2 inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white/85 dark:bg-[#11131F]/80 px-3 py-1.5 text-xs font-semibold text-amber-600 dark:text-amber-300 shadow-lg backdrop-blur-md">
              <Database className="h-3.5 w-3.5 text-amber-500 dark:text-amber-400" />
              <span>SQL</span>
            </div>

            {/* TypeScript Badge */}
            <div className="animate-float absolute left-8 2xl:left-20 bottom-10 -rotate-3 inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-white/10 bg-white/85 dark:bg-[#11131F]/80 px-3 py-1.5 text-xs font-semibold text-sky-700 dark:text-sky-200 shadow-lg backdrop-blur-md">
              <span className="flex h-4 w-4 items-center justify-center rounded bg-sky-500 text-[9px] font-extrabold text-white">
                TS
              </span>
              <span>TypeScript</span>
            </div>
          </div>

          {/* RIGHT FLOATING ELEMENTS */}
          <div
            dir="ltr"
            aria-hidden="true"
            className="hidden xl:block pointer-events-none"
          >
            {/* Docker Badge */}
            <div className="animate-float-delayed absolute right-12 2xl:right-28 top-16 rotate-6 inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-white/10 bg-white/85 dark:bg-[#11131F]/80 px-3 py-1.5 text-xs font-semibold text-sky-600 dark:text-sky-300 shadow-lg backdrop-blur-md">
              <Container className="h-3.5 w-3.5 text-sky-500 dark:text-sky-400" />
              <span>Docker</span>
            </div>

            {/* API Operational Chart Card */}
            <div className="animate-float absolute right-6 2xl:right-16 top-1/2 -translate-y-1/2 rotate-2 w-48 2xl:w-56 rounded-xl border border-emerald-200 dark:border-emerald-400/20 bg-white/90 dark:bg-[#0D101B]/85 p-3.5 shadow-lg dark:shadow-[0_0_30px_rgba(16,185,129,0.12)] backdrop-blur-md">
              <div className="flex items-center gap-1.5 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400 mb-2">
                <Activity className="h-3 w-3" />
                <span>API operational • 34ms</span>
              </div>
              <svg
                viewBox="0 0 220 55"
                className="w-full h-11 overflow-visible"
                fill="none"
              >
                <defs>
                  <linearGradient id="pulseFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10B981" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 42 C20 42, 30 32, 48 32 C66 32, 72 46, 88 44 C104 42, 112 8, 126 8 C140 8, 146 36, 162 36 C178 36, 190 24, 220 28 L220 55 L0 55 Z"
                  fill="url(#pulseFill)"
                />
                <path
                  d="M0 42 C20 42, 30 32, 48 32 C66 32, 72 46, 88 44 C104 42, 112 8, 126 8 C140 8, 146 36, 162 36 C178 36, 190 24, 220 28"
                  stroke="#10B981"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            {/* Next.js Badge */}
            <div className="animate-float-slow absolute right-14 2xl:right-32 bottom-12 rotate-3 inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-white/10 bg-white/85 dark:bg-[#11131F]/80 px-3 py-1.5 text-xs font-semibold text-slate-800 dark:text-zinc-200 shadow-lg backdrop-blur-md">
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-slate-900 dark:bg-white text-[9px] font-black text-white dark:text-black">
                N
              </span>
              <span>Next.js</span>
            </div>
          </div>

          {/* CENTER CONTENT */}
          <div className="relative z-10 mx-auto max-w-2xl text-center space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 dark:border-indigo-400/25 bg-indigo-50 dark:bg-indigo-500/10 px-4 py-1.5 text-xs font-semibold text-indigo-700 dark:text-indigo-200 shadow-inner">
              <Sparkles className="h-3.5 w-3.5 text-amber-500 dark:text-amber-300" />
              <span>ProgDev • Laravel 11 API • Next.js 16</span>
            </div>

            <h1 className="mx-auto max-w-2xl text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.18] bg-gradient-to-r from-sky-500 via-indigo-600 to-amber-500 dark:from-sky-400 dark:via-indigo-400 dark:to-amber-300 bg-clip-text text-transparent">
              {isAr
                ? "ProgDev — مركز المعرفة البرمجية"
                : "ProgDev — Engineering Knowledge, Structured."}
            </h1>

            <p className="mx-auto max-w-xl text-sm sm:text-base text-slate-600 dark:text-zinc-400 leading-relaxed">
              {isAr
                ? "منصة ProgDev — شروحات ومقالات تقنية عملية في تطوير الويب وهندسة البرمجيات، مع بحث فوري ودعم كامل للغتين العربية والإنجليزية."
                : "Practical engineering guides, full-stack articles, and developer notes — built with instant search, live API sync, and RTL/LTR switching."}
            </p>

            {/* Search Bar */}
            <div className="mx-auto max-w-lg pt-2">
              <div
                onClick={() => setPaletteOpen(true)}
                className="group flex items-center gap-3 rounded-xl border border-slate-200 dark:border-indigo-500/35 bg-white/95 dark:bg-[#0D101B]/90 px-4 py-3 shadow-lg dark:shadow-[0_0_30px_rgba(99,102,241,0.18)] backdrop-blur-md transition focus-within:border-indigo-500 dark:focus-within:border-indigo-400 cursor-pointer"
              >
                <Search className="h-4 w-4 text-slate-400 dark:text-zinc-400 shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  onFocus={() => setPaletteOpen(true)}
                  placeholder={
                    isAr
                      ? "ابحث في الأدلة التقنية والمقالات..."
                      : "Search documentation, articles, or code..."
                  }
                  className="w-full bg-transparent text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-zinc-500 outline-none cursor-pointer"
                />
                <kbd className="hidden sm:inline-flex items-center rounded-md border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-white/5 px-2 py-0.5 text-[11px] font-medium text-slate-500 dark:text-zinc-400">
                  ⌘K
                </kbd>
              </div>
            </div>
          </div>
        </div>

        {/* Animated Tech Marquee Strip */}
        <div
          dir="ltr"
          className="relative overflow-hidden border-y border-slate-200/80 dark:border-white/10 bg-white/70 dark:bg-[#0A0C14]/80 py-3.5"
        >
          <div className="animate-marquee flex items-center gap-10 whitespace-nowrap text-[11px] font-semibold tracking-widest uppercase text-slate-500 dark:text-zinc-400">
            {[...marqueeItems, ...marqueeItems].map((item, idx) => (
              <span key={idx} className="inline-flex items-center gap-3">
                <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        posts={posts}
        categories={categories}
      />
    </>
  );
}
