"use client";

import type { FormEvent } from "react";
import { AlertCircle, Loader2, X } from "lucide-react";
import type { Category, CategoryPayload } from "@/lib/api";

interface CategoryModalProps {
  open: boolean;
  isAr: boolean;
  editingCategory: Category | null;
  catForm: CategoryPayload;
  saving: boolean;
  error: string;
  onClose: () => void;
  onChange: (next: CategoryPayload) => void;
  onSubmit: (e: FormEvent) => void;
}

export function CategoryModal({
  open,
  isAr,
  editingCategory,
  catForm,
  saving,
  error,
  onClose,
  onChange,
  onSubmit,
}: CategoryModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#111114] p-6 shadow-2xl space-y-5">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold">
            {editingCategory
              ? isAr
                ? "تعديل التصنيف"
                : "Edit Category"
              : isAr
                ? "تصنيف جديد"
                : "New Category"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-zinc-800 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {error && (
          <div className="flex items-center gap-2 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-sm text-rose-500">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-zinc-300">
              {isAr ? "الاسم (إنجليزي)" : "Name (EN)"}
            </label>
            <input
              type="text"
              required
              value={catForm.name_en}
              onChange={(e) =>
                onChange({ ...catForm, name_en: e.target.value })
              }
              className="w-full rounded-lg border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 py-2 text-sm outline-none focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-zinc-300">
              {isAr ? "الاسم (عربي)" : "Name (AR)"}
            </label>
            <input
              type="text"
              required
              dir="rtl"
              value={catForm.name_ar}
              onChange={(e) =>
                onChange({ ...catForm, name_ar: e.target.value })
              }
              className="w-full rounded-lg border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 py-2 text-sm outline-none focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-zinc-300">
              Slug ({isAr ? "اختياري" : "Optional"})
            </label>
            <input
              type="text"
              value={catForm.slug || ""}
              onChange={(e) => onChange({ ...catForm, slug: e.target.value })}
              placeholder="e.g. devops-cloud"
              className="w-full rounded-lg border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 py-2 text-sm font-mono outline-none focus:border-indigo-500"
            />
          </div>

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-200 dark:border-zinc-800 px-4 py-2 text-sm font-medium hover:bg-slate-100 dark:hover:bg-zinc-800 transition cursor-pointer"
            >
              {isAr ? "إلغاء" : "Cancel"}
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 disabled:opacity-60 px-5 py-2 text-sm font-semibold text-white transition cursor-pointer"
            >
              {saving && <Loader2 className="h-4 w-4 animate-spin" />}
              {editingCategory
                ? isAr
                  ? "حفظ"
                  : "Save"
                : isAr
                  ? "إضافة"
                  : "Add"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
