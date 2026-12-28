"use client";

import type { FormEvent } from "react";
import { AlertCircle, Loader2, X } from "lucide-react";
import type { Category, Post, PostPayload } from "@/lib/api";

interface PostModalProps {
  open: boolean;
  isAr: boolean;
  editingPost: Post | null;
  form: PostPayload;
  categories: Category[];
  categoriesLoading: boolean;
  saving: boolean;
  actionError: string;
  imageFile: File | null;
  imagePreview: string | null;
  onClose: () => void;
  onFormChange: (next: PostPayload) => void;
  onImageSelect: (file: File | null) => void;
  onRemoveImage: () => void;
  onSubmit: (e: FormEvent) => void;
}

export function PostModal({
  open,
  isAr,
  editingPost,
  form,
  categories,
  categoriesLoading,
  saving,
  actionError,
  imageFile,
  imagePreview,
  onClose,
  onFormChange,
  onImageSelect,
  onRemoveImage,
  onSubmit,
}: PostModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
      <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#111114] p-6 shadow-2xl space-y-5">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold">
            {editingPost
              ? isAr
                ? "تعديل المقال"
                : "Edit Article"
              : isAr
                ? "إنشاء مقال جديد"
                : "New Article"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-zinc-800 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {actionError && (
          <div className="flex items-center gap-2 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-sm text-rose-500">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{actionError}</span>
          </div>
        )}

        <form onSubmit={onSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-zinc-300">
                {isAr ? "العنوان (إنجليزي)" : "Title (EN)"}
              </label>
              <input
                type="text"
                required
                value={form.title_en}
                onChange={(e) =>
                  onFormChange({ ...form, title_en: e.target.value })
                }
                className="w-full rounded-lg border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 py-2 text-sm outline-none focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-zinc-300">
                {isAr ? "العنوان (عربي)" : "Title (AR)"}
              </label>
              <input
                type="text"
                required
                dir="rtl"
                value={form.title_ar}
                onChange={(e) =>
                  onFormChange({ ...form, title_ar: e.target.value })
                }
                className="w-full rounded-lg border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 py-2 text-sm outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-zinc-300">
                {isAr ? "التصنيف" : "Category"}
              </label>
              <select
                value={form.category_id}
                onChange={(e) =>
                  onFormChange({ ...form, category_id: Number(e.target.value) })
                }
                disabled={categoriesLoading}
                className="w-full rounded-lg border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 py-2 text-sm text-slate-900 dark:text-zinc-100 outline-none focus:border-indigo-500"
              >
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {isAr ? cat.name_ar : cat.name_en}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-zinc-300">
                {isAr ? "الحالة" : "Status"}
              </label>
              <select
                value={form.status || "published"}
                onChange={(e) =>
                  onFormChange({
                    ...form,
                    status: e.target.value as "draft" | "published",
                  })
                }
                className="w-full rounded-lg border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 py-2 text-sm text-slate-900 dark:text-zinc-100 outline-none focus:border-indigo-500"
              >
                <option value="published">
                  {isAr ? "منشور (Published)" : "Published"}
                </option>
                <option value="draft">
                  {isAr ? "مسودة (Draft)" : "Draft"}
                </option>
              </select>
            </div>
          </div>

          <div className="space-y-3">
            <label className="block text-sm font-medium text-slate-700 dark:text-zinc-300">
              {isAr ? "الصورة البارزة (اختياري)" : "Featured Image (Optional)"}
            </label>

            <div className="flex items-center gap-3 rounded-lg border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-2">
              <label className="shrink-0 cursor-pointer rounded-md bg-indigo-600 hover:bg-indigo-500 px-3.5 py-1.5 text-xs font-semibold text-white transition">
                <span>
                  {imageFile
                    ? isAr
                      ? "تغيير الملف"
                      : "Change File"
                    : imagePreview
                      ? isAr
                        ? "تغيير الصورة"
                        : "Replace Image"
                      : isAr
                        ? "اختيار صورة"
                        : "Choose File"}
                </span>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/jpg,image/webp"
                  className="hidden"
                  onChange={(e) => onImageSelect(e.target.files?.[0] || null)}
                />
              </label>

              <span className="truncate text-xs text-slate-500 dark:text-zinc-400">
                {imageFile
                  ? imageFile.name
                  : imagePreview
                    ? isAr
                      ? "يوجد صورة حالية (يمكنك رفع صورة جديدة لاستبدالها)"
                      : "Current image loaded (choose a new file to replace)"
                    : isAr
                      ? "لم يتم اختيار ملف"
                      : "No file chosen"}
              </span>
            </div>

            {imagePreview && (
              <div className="mt-2.5 flex items-center gap-3">
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="h-20 w-32 rounded-lg object-cover border border-slate-200 dark:border-zinc-800"
                />
                <button
                  type="button"
                  onClick={onRemoveImage}
                  className="text-xs font-medium text-rose-500 hover:underline cursor-pointer"
                >
                  {isAr ? "إزالة المعاينة" : "Remove preview"}
                </button>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-zinc-300">
                {isAr ? "مقتطف (إنجليزي)" : "Excerpt (EN)"}
              </label>
              <textarea
                rows={2}
                value={form.excerpt_en || ""}
                onChange={(e) =>
                  onFormChange({ ...form, excerpt_en: e.target.value })
                }
                className="w-full rounded-lg border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 py-2 text-sm outline-none focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-zinc-300">
                {isAr ? "مقتطف (عربي)" : "Excerpt (AR)"}
              </label>
              <textarea
                rows={2}
                dir="rtl"
                value={form.excerpt_ar || ""}
                onChange={(e) =>
                  onFormChange({ ...form, excerpt_ar: e.target.value })
                }
                className="w-full rounded-lg border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 py-2 text-sm outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-zinc-300">
                {isAr ? "المحتوى (إنجليزي)" : "Content (EN)"}
              </label>
              <textarea
                rows={5}
                required
                value={form.content_en}
                onChange={(e) =>
                  onFormChange({ ...form, content_en: e.target.value })
                }
                className="w-full rounded-lg border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 py-2 text-sm outline-none focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-zinc-300">
                {isAr ? "المحتوى (عربي)" : "Content (AR)"}
              </label>
              <textarea
                rows={5}
                required
                dir="rtl"
                value={form.content_ar}
                onChange={(e) =>
                  onFormChange({ ...form, content_ar: e.target.value })
                }
                className="w-full rounded-lg border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 py-2 text-sm outline-none focus:border-indigo-500"
              />
            </div>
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
              {editingPost
                ? isAr
                  ? "حفظ التغييرات"
                  : "Save Changes"
                : isAr
                  ? "إنشاء المقال"
                  : "Create Article"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
