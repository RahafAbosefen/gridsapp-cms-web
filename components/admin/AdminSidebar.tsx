"use client";

import Link from "next/link";
import {
  BookOpen,
  Edit3,
  LayoutDashboard,
  LogOut,
  Plus,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import type { AdminUser, Category, Post } from "@/lib/api";

interface AdminSidebarProps {
  isAr: boolean;
  sidebarOpen: boolean;
  onClose: () => void;
  user: AdminUser | null;
  posts: Post[];
  totalPosts: number;
  categories: Category[];
  selectedCategory: number | "all";
  onSelectCategory: (catId: number | "all") => void;
  onCreateCategory: () => void;
  onEditCategory: (cat: Category) => void;
  onDeleteCategory: (cat: Category) => void;
  onLogout: () => void;
}

export function AdminSidebar({
  isAr,
  sidebarOpen,
  onClose,
  user,
  posts,
  totalPosts,
  categories,
  selectedCategory,
  onSelectCategory,
  onCreateCategory,
  onEditCategory,
  onDeleteCategory,
  onLogout,
}: AdminSidebarProps) {
  return (
    <>
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed inset-y-0 start-0 z-50 w-64 border-e border-slate-200/80 dark:border-zinc-800/80 bg-white dark:bg-[#0C0C0F] flex flex-col transition-transform duration-200 lg:static lg:translate-x-0 ${
          sidebarOpen
            ? "translate-x-0"
            : isAr
              ? "translate-x-full lg:translate-x-0"
              : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="flex h-16 items-center justify-between px-5 border-b border-slate-200/80 dark:border-zinc-800/80">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-md shadow-indigo-500/20">
              <Sparkles className="h-4 w-4" />
            </div>
            <div className="leading-tight">
              <p className="text-sm font-bold tracking-tight">ProgDev</p>
              <p className="text-xs font-medium text-slate-500 dark:text-zinc-500">
                {isAr ? "لوحة الإدارة" : "Admin Console"}
              </p>
            </div>
          </Link>
          <button
            type="button"
            onClick={onClose}
            className="lg:hidden rounded-lg p-1.5 hover:bg-slate-100 dark:hover:bg-zinc-800"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav className="flex-1 p-3 space-y-1">
          <div className="px-3 py-2.5 text-sm font-semibold uppercase tracking-wider text-slate-400 dark:text-zinc-500">
            {isAr ? "إدارة المحتوى" : "Workspace"}
          </div>

          <button
            type="button"
            onClick={() => onSelectCategory("all")}
            className={`w-full flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition cursor-pointer ${
              selectedCategory === "all"
                ? "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20"
                : "text-slate-600 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-zinc-800/60"
            }`}
          >
            <LayoutDashboard className="h-4 w-4" />
            <span>{isAr ? "جميع المقالات" : "All Articles"}</span>
            <span className="ms-auto rounded-full bg-slate-200/80 dark:bg-zinc-800 px-2 py-0.5 text-xs font-semibold">
              {totalPosts || posts.length}
            </span>
          </button>

          <Link
            href="/"
            className="w-full flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-zinc-800/60 transition"
          >
            <BookOpen className="h-4 w-4" />
            <span>{isAr ? "عرض الموقع الرئيسي" : "Live Hub"}</span>
          </Link>

          <div className="pt-5 px-3 py-2 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
            <span>{isAr ? "التصنيفات" : "Categories"}</span>
            <button
              type="button"
              onClick={onCreateCategory}
              title={isAr ? "إضافة تصنيف" : "Add category"}
              className="rounded-md p-1 hover:bg-indigo-500/15 hover:text-indigo-500 transition cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="space-y-0.5">
            {categories.map((cat) => {
              const count = posts.filter(
                (p) => p.category?.id === cat.id,
              ).length;
              return (
                <div key={cat.id} className="group flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => {
                      onSelectCategory(cat.id);
                      onClose();
                    }}
                    className={`flex-1 flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition cursor-pointer min-w-0 ${
                      selectedCategory === cat.id
                        ? "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400"
                        : "text-slate-600 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-zinc-800/60"
                    }`}
                  >
                    <span className="truncate">
                      {isAr ? cat.name_ar : cat.name_en}
                    </span>
                    <span className="text-xs text-slate-500 dark:text-zinc-400">
                      {count}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onEditCategory(cat)}
                    title={isAr ? "تعديل" : "Edit"}
                    className="opacity-0 group-hover:opacity-100 rounded p-1 text-slate-400 hover:text-indigo-500 transition cursor-pointer"
                  >
                    <Edit3 className="h-3.5 w-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onDeleteCategory(cat)}
                    title={isAr ? "حذف" : "Delete"}
                    className="opacity-0 group-hover:opacity-100 rounded p-1 text-slate-400 hover:text-rose-500 transition cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        </nav>

        <div className="p-3 border-t border-slate-200/80 dark:border-zinc-800/80 space-y-2">
          <div className="flex items-center gap-2.5 rounded-lg bg-slate-100/80 dark:bg-zinc-900/70 px-3 py-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-500/20 text-sm font-bold text-indigo-600 dark:text-indigo-400">
              {(user?.name || "A").charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">
                {user?.name || "Admin"}
              </p>
              <p className="truncate text-xs text-slate-500 dark:text-zinc-500">
                {user?.email || "admin@progdev.dev"}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onLogout}
            className="w-full inline-flex items-center justify-center gap-2 rounded-lg border border-rose-500/20 bg-rose-500/5 hover:bg-rose-500/15 py-2 text-sm font-semibold text-rose-500 transition cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>{isAr ? "تسجيل الخروج" : "Sign Out"}</span>
          </button>
        </div>
      </aside>
    </>
  );
}
