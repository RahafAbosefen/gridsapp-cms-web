"use client";

import { useEffect, useState } from "react";
import { getCategories, getPosts, type Category, type Post } from "../lib/api";

export default function HomePage() {
  const [lang, setLang] = useState<"en" | "ar">("en");
  const [categories, setCategories] = useState<Category[]>([]);
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const isAr = lang === "ar";

  useEffect(() => {
    async function loadData() {
      try {
        const [catsData, postsData] = await Promise.all([
          getCategories(),
          getPosts(),
        ]);
        setCategories(catsData);
        setPosts(postsData);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong");
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  return (
    <main
      dir={isAr ? "rtl" : "ltr"}
      className="min-h-screen bg-slate-50 text-slate-900 px-6 py-10"
    >
      <div className="max-w-5xl mx-auto">
        {/* Header & Language Switcher */}
        <header className="flex items-center justify-between border-b border-slate-200 pb-6 mb-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              {isAr ? "نظام إدارة المحتوى" : "GridsApp CMS"}
            </h1>
            <p className="text-slate-600 mt-1">
              {isAr
                ? "واجهة ثنائية اللغة مربوطة مع Laravel API"
                : "Bilingual frontend powered by Laravel API"}
            </p>
          </div>

          <button
            onClick={() => setLang(isAr ? "en" : "ar")}
            className="px-4 py-2 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-700 transition cursor-pointer"
          >
            {isAr ? "English" : "العربية"}
          </button>
        </header>

        {loading && (
          <p className="text-slate-500">
            {isAr ? "جاري تحميل المحتوى..." : "Loading content..."}
          </p>
        )}

        {error && (
          <div className="p-4 rounded-lg bg-red-50 text-red-700 border border-red-200">
            {error}
          </div>
        )}

        {!loading && !error && (
          <>
            {/* Categories Section */}
            <section className="mb-10">
              <h2 className="text-xl font-semibold mb-4">
                {isAr ? "التصنيفات" : "Categories"}
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {categories.map((cat) => (
                  <div
                    key={cat.id}
                    className="p-5 rounded-xl bg-white border border-slate-200 shadow-sm"
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-lg">
                        {isAr ? cat.name_ar : cat.name_en}
                      </h3>
                      <span className="text-xs px-2.5 py-1 rounded-full bg-slate-100 text-slate-600">
                        {cat.posts_count ?? 0} {isAr ? "مقال" : "posts"}
                      </span>
                    </div>
                    <p className="text-slate-600 text-sm mt-2">
                      {isAr ? cat.description_ar : cat.description_en}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Posts Section */}
            <section>
              <h2 className="text-xl font-semibold mb-4">
                {isAr ? "أحدث المقالات" : "Latest Posts"}
              </h2>
              <div className="space-y-4">
                {posts.map((post) => (
                  <article
                    key={post.id}
                    className="p-6 rounded-xl bg-white border border-slate-200 shadow-sm"
                  >
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-2">
                      {post.category && (
                        <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 font-medium">
                          {isAr ? post.category.name_ar : post.category.name_en}
                        </span>
                      )}
                      {post.user && <span>• {post.user.name}</span>}
                    </div>
                    <h3 className="text-xl font-semibold">
                      {isAr ? post.title_ar : post.title_en}
                    </h3>
                    <p className="text-slate-600 mt-2">
                      {isAr ? post.excerpt_ar : post.excerpt_en}
                    </p>
                  </article>
                ))}
              </div>
            </section>
          </>
        )}
      </div>
    </main>
  );
}
