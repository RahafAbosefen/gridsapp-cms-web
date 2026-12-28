"use client";

import { Edit3, Loader2, Trash2 } from "lucide-react";
import type { Post } from "@/lib/api";

interface ArticlesTableProps {
  isAr: boolean;
  posts: Post[];
  loading: boolean;
  currentPage: number;
  lastPage: number;
  totalPosts: number;
  onToggleStatus: (post: Post) => void;
  onEdit: (post: Post) => void;
  onDelete: (post: Post) => void;
  onPageChange: (page: number) => void;
}

export function ArticlesTable({
  isAr,
  posts,
  loading,
  currentPage,
  lastPage,
  totalPosts,
  onToggleStatus,
  onEdit,
  onDelete,
  onPageChange,
}: ArticlesTableProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200/80 dark:border-zinc-800/80 bg-white dark:bg-[#111114] shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-start">
          <thead className="border-b border-slate-200/80 dark:border-zinc-800/80 bg-slate-50/80 dark:bg-zinc-950/60 text-sm text-slate-500 dark:text-zinc-400">
            <tr>
              <th className="px-5 py-3.5 font-semibold text-start">
                {isAr ? "المقال" : "Article"}
              </th>
              <th className="px-5 py-3.5 font-semibold text-start">
                {isAr ? "التصنيف" : "Category"}
              </th>
              <th className="px-5 py-3.5 font-semibold text-start">
                {isAr ? "الحالة" : "Status"}
              </th>
              <th className="px-5 py-3.5 font-semibold text-start">Slug</th>
              <th className="px-5 py-3.5 font-semibold text-end">
                {isAr ? "إجراءات" : "Actions"}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200/70 dark:divide-zinc-800/70">
            {loading ? (
              <tr>
                <td
                  colSpan={5}
                  className="px-5 py-12 text-center text-slate-500 dark:text-zinc-400"
                >
                  <Loader2 className="h-5 w-5 animate-spin inline me-2" />
                  {isAr ? "جاري تحميل المقالات..." : "Loading articles..."}
                </td>
              </tr>
            ) : posts.length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  className="px-5 py-12 text-center text-slate-500 dark:text-zinc-400"
                >
                  {isAr
                    ? "لا توجد مقالات مطابقة للبحث أو الفلتر."
                    : "No articles match your search or filter."}
                </td>
              </tr>
            ) : (
              posts.map((post) => (
                <tr
                  key={post.id}
                  className="hover:bg-slate-50/70 dark:hover:bg-zinc-900/40 transition"
                >
                  <td className="px-5 py-4 max-w-md">
                    <p className="font-semibold text-slate-900 dark:text-zinc-100 truncate">
                      {isAr ? post.title_ar : post.title_en}
                    </p>
                    {(isAr ? post.excerpt_ar : post.excerpt_en) && (
                      <p className="mt-0.5 text-xs text-slate-500 dark:text-zinc-400 truncate">
                        {isAr ? post.excerpt_ar : post.excerpt_en}
                      </p>
                    )}
                  </td>

                  <td className="px-5 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center rounded-full border border-indigo-500/20 bg-indigo-500/10 px-2.5 py-0.5 text-xs font-medium text-indigo-600 dark:text-indigo-400">
                      {post.category
                        ? isAr
                          ? post.category.name_ar
                          : post.category.name_en
                        : isAr
                          ? "عام"
                          : "General"}
                    </span>
                  </td>

                  <td className="px-5 py-4 whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => onToggleStatus(post)}
                      title={
                        isAr ? "اضغط لتغيير الحالة" : "Click to toggle status"
                      }
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium cursor-pointer transition hover:opacity-80 ${
                        post.status === "published"
                          ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20"
                          : "bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          post.status === "published"
                            ? "bg-emerald-500"
                            : "bg-amber-500"
                        }`}
                      />
                      {post.status === "published"
                        ? isAr
                          ? "منشور"
                          : "Published"
                        : isAr
                          ? "مسودة"
                          : "Draft"}
                    </button>
                  </td>

                  <td className="px-5 py-4 whitespace-nowrap font-mono text-xs text-slate-500 dark:text-zinc-400">
                    {post.slug}
                  </td>

                  <td className="px-5 py-4 whitespace-nowrap text-end">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onEdit(post)}
                        title={isAr ? "تعديل" : "Edit"}
                        className="rounded-lg border border-slate-200 dark:border-zinc-800 p-1.5 text-slate-600 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-zinc-800 hover:text-indigo-600 dark:hover:text-indigo-400 transition cursor-pointer"
                      >
                        <Edit3 className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(post)}
                        title={isAr ? "حذف" : "Delete"}
                        className="rounded-lg border border-slate-200 dark:border-zinc-800 p-1.5 text-slate-600 dark:text-zinc-400 hover:bg-rose-500/10 hover:border-rose-500/30 hover:text-rose-500 transition cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {totalPosts > 0 && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-slate-200/80 dark:border-zinc-800/80 bg-slate-50/50 dark:bg-zinc-950/40 px-5 py-3 text-sm">
          <p className="text-slate-500 dark:text-zinc-400">
            {isAr
              ? `صفحة ${currentPage} من ${lastPage} — إجمالي ${totalPosts} مقال`
              : `Page ${currentPage} of ${lastPage} — ${totalPosts} total articles`}
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={currentPage <= 1 || loading}
              onClick={() => onPageChange(Math.max(1, currentPage - 1))}
              className="rounded-lg border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 py-1.5 font-medium text-slate-700 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-zinc-800 disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
            >
              {isAr ? "السابق" : "Previous"}
            </button>

            <button
              type="button"
              disabled={currentPage >= lastPage || loading}
              onClick={() => onPageChange(Math.min(lastPage, currentPage + 1))}
              className="rounded-lg border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 py-1.5 font-medium text-slate-700 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-zinc-800 disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
            >
              {isAr ? "التالي" : "Next"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
