"use client";

import { CheckCircle2, Edit3, FileText, Layers } from "lucide-react";

interface StatsCardsProps {
  isAr: boolean;
  totalCount: number;
  publishedCount: number;
  draftCount: number;
  activeCategoriesCount: number;
}

export function StatsCards({
  isAr,
  totalCount,
  publishedCount,
  draftCount,
  activeCategoriesCount,
}: StatsCardsProps) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <div className="rounded-xl border border-slate-200/80 dark:border-zinc-800/80 bg-white dark:bg-[#111114] p-5 space-y-2 shadow-sm">
        <div className="flex items-center justify-between text-sm text-slate-500 dark:text-zinc-400">
          <span>{isAr ? "إجمالي المقالات" : "Total Articles"}</span>
          <FileText className="h-4 w-4 text-indigo-500" />
        </div>
        <p className="text-3xl font-bold tracking-tight">{totalCount}</p>
      </div>

      <div className="rounded-xl border border-slate-200/80 dark:border-zinc-800/80 bg-white dark:bg-[#111114] p-5 space-y-2 shadow-sm">
        <div className="flex items-center justify-between text-sm text-slate-500 dark:text-zinc-400">
          <span>{isAr ? "المنشور" : "Published"}</span>
          <CheckCircle2 className="h-4 w-4 text-emerald-500" />
        </div>
        <p className="text-3xl font-bold tracking-tight text-emerald-600 dark:text-emerald-400">
          {publishedCount}
        </p>
      </div>

      <div className="rounded-xl border border-slate-200/80 dark:border-zinc-800/80 bg-white dark:bg-[#111114] p-5 space-y-2 shadow-sm">
        <div className="flex items-center justify-between text-sm text-slate-500 dark:text-zinc-400">
          <span>{isAr ? "المسودات" : "Drafts"}</span>
          <Edit3 className="h-4 w-4 text-amber-500" />
        </div>
        <p className="text-3xl font-bold tracking-tight text-amber-600 dark:text-amber-400">
          {draftCount}
        </p>
      </div>

      <div className="rounded-xl border border-slate-200/80 dark:border-zinc-800/80 bg-white dark:bg-[#111114] p-5 space-y-2 shadow-sm">
        <div className="flex items-center justify-between text-sm text-slate-500 dark:text-zinc-400">
          <span>{isAr ? "التصنيفات النشطة" : "Active Categories"}</span>
          <Layers className="h-4 w-4 text-violet-500" />
        </div>
        <p className="text-3xl font-bold tracking-tight">
          {activeCategoriesCount}
        </p>
      </div>
    </div>
  );
}
