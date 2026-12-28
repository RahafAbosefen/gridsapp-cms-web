"use client";

import { useEffect, useState, useMemo, useRef } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  FileText,
  ArrowRight,
  ArrowLeft,
  X,
  CornerDownLeft,
  Layers,
} from "lucide-react";
import { useAppPreferences } from "@/components/AppPreferencesProvider";
import type { Post, Category } from "@/lib/api";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  posts: Post[];
  categories?: Category[];
}

export default function CommandPalette({
  open,
  onClose,
  posts,
  categories = [],
}: CommandPaletteProps) {
  const { isAr } = useAppPreferences();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const EnterIcon = isAr ? ArrowLeft : ArrowRight;

  // تصفية المقالات فورياً
  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return posts.slice(0, 6);
    return posts
      .filter((post) => {
        const titleEn = post.title_en?.toLowerCase() || "";
        const titleAr = post.title_ar?.toLowerCase() || "";
        const excerptEn = post.excerpt_en?.toLowerCase() || "";
        const excerptAr = post.excerpt_ar?.toLowerCase() || "";
        const slug = post.slug?.toLowerCase() || "";
        const catEn = post.category?.name_en?.toLowerCase() || "";
        const catAr = post.category?.name_ar?.toLowerCase() || "";
        return (
          titleEn.includes(q) ||
          titleAr.includes(q) ||
          excerptEn.includes(q) ||
          excerptAr.includes(q) ||
          slug.includes(q) ||
          catEn.includes(q) ||
          catAr.includes(q)
        );
      })
      .slice(0, 8);
  }, [query, posts]);

  // إعادة ضبط الفهرس والتركيز عند الفتح
  useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  // التنقل بالكيبورد (↑ ↓ Enter Esc)
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((prev) =>
          prev < filteredPosts.length - 1 ? prev + 1 : 0,
        );
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((prev) =>
          prev > 0 ? prev - 1 : filteredPosts.length - 1,
        );
      } else if (e.key === "Enter" && filteredPosts[activeIndex]) {
        e.preventDefault();
        const post = filteredPosts[activeIndex];
        onClose();
        router.push(`/posts/${post.slug}`);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, filteredPosts, activeIndex, onClose, router]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center bg-black/60 p-4 pt-[12vh] backdrop-blur-sm animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#111114] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* شريط الإدخال */}
        <div className="flex items-center gap-3 border-b border-slate-200 dark:border-zinc-800 px-4 py-3.5">
          <Search className="h-5 w-5 shrink-0 text-indigo-500" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder={
              isAr
                ? "ابحث في المقالات، الشروحات، أو التصنيفات..."
                : "Search documentation, articles, or categories..."
            }
            className="w-full bg-transparent text-sm text-slate-900 dark:text-zinc-100 placeholder:text-slate-400 dark:placeholder:text-zinc-500 outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-md border border-slate-200 dark:border-zinc-800 px-1.5 py-0.5 text-[11px] font-medium text-slate-500 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-zinc-800 cursor-pointer"
          >
            ESC
          </button>
        </div>

        {/* النتائج */}
        <div className="max-h-[55vh] overflow-y-auto p-2 space-y-1">
          {filteredPosts.length === 0 ? (
            <div className="py-10 text-center text-sm text-slate-500 dark:text-zinc-400">
              {isAr
                ? `لا توجد نتائج مطابقة لـ "${query}"`
                : `No results found for "${query}"`}
            </div>
          ) : (
            <>
              <div className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-zinc-500">
                {query.trim()
                  ? isAr
                    ? "نتائج البحث"
                    : "Search Results"
                  : isAr
                    ? "أحدث المقالات"
                    : "Recent Articles"}
              </div>
              {filteredPosts.map((post, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={post.id}
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => {
                      onClose();
                      router.push(`/posts/${post.slug}`);
                    }}
                    className={`w-full flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-start transition cursor-pointer ${
                      isActive
                        ? "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400"
                        : "text-slate-700 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-zinc-900"
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
                          isActive
                            ? "border-indigo-500/30 bg-indigo-500/15 text-indigo-600 dark:text-indigo-400"
                            : "border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-900 text-slate-500 dark:text-zinc-400"
                        }`}
                      >
                        <FileText className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold">
                          {isAr ? post.title_ar : post.title_en}
                        </p>
                        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-zinc-500">
                          {post.category && (
                            <span className="inline-flex items-center gap-1">
                              <Layers className="h-3 w-3" />
                              {isAr
                                ? post.category.name_ar
                                : post.category.name_en}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <EnterIcon
                      className={`h-4 w-4 shrink-0 transition ${
                        isActive ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  </button>
                );
              })}
            </>
          )}
        </div>

        {/* الفوتر (اختصارات الكيبورد) */}
        <div className="flex items-center justify-between border-t border-slate-200 dark:border-zinc-800 bg-slate-50/60 dark:bg-zinc-950/60 px-4 py-2 text-[11px] text-slate-500 dark:text-zinc-500">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1">
              <kbd className="rounded border border-slate-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-1.5 py-0.5 font-mono">
                ↑↓
              </kbd>
              {isAr ? "للتنقل" : "to navigate"}
            </span>
            <span className="inline-flex items-center gap-1">
              <kbd className="rounded border border-slate-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-1.5 py-0.5 font-mono">
                <CornerDownLeft className="h-3 w-3" />
              </kbd>
              {isAr ? "للفتح" : "to select"}
            </span>
          </div>
          <span>ProgDev Search</span>
        </div>
      </div>
    </div>
  );
}
