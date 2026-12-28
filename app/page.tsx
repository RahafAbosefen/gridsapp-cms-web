"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useAppPreferences } from "@/components/AppPreferencesProvider";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  FileText,
  Layers,
  Zap,
} from "lucide-react";
import { getCategories, getPosts, type Post, type Category } from "@/lib/api";
import { getCategoryMeta, getImageUrl } from "@/lib/utils";
import HeroSection from "@/components/HeroSection";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PostCard } from "@/components/PostCard";

function FeaturedIllustration() {
  return (
    <div className="relative flex h-full min-h-[250px] w-full items-center justify-center overflow-hidden bg-[#090912]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_45%_50%,rgba(99,102,241,0.35),transparent_65%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_80%,rgba(56,189,248,0.22),transparent_50%)]" />
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(148,163,184,0.25) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.25) 1px, transparent 1px)",
          backgroundSize: "26px 26px",
        }}
      />
      <svg
        viewBox="0 0 380 220"
        className="relative z-10 h-48 w-auto drop-shadow-[0_0_25px_rgba(99,102,241,0.45)]"
        fill="none"
      >
        <path
          d="M90 135 L145 110 M240 120 L295 145 M190 45 L190 70"
          stroke="#60A5FA"
          strokeWidth="1.5"
          strokeDasharray="4 4"
          opacity="0.7"
        />
        <g transform="translate(65,105)">
          <rect
            x="0"
            y="0"
            width="44"
            height="44"
            rx="10"
            fill="#0F172A"
            fillOpacity="0.8"
            stroke="#38BDF8"
            strokeWidth="1.2"
          />
          <ellipse
            cx="22"
            cy="22"
            rx="12"
            ry="5"
            stroke="#38BDF8"
            strokeWidth="1.2"
          />
          <ellipse
            cx="22"
            cy="22"
            rx="12"
            ry="5"
            stroke="#38BDF8"
            strokeWidth="1.2"
            transform="rotate(60 22 22)"
          />
          <ellipse
            cx="22"
            cy="22"
            rx="12"
            ry="5"
            stroke="#38BDF8"
            strokeWidth="1.2"
            transform="rotate(120 22 22)"
          />
          <circle cx="22" cy="22" r="2.2" fill="#7DD3FC" />
        </g>
        <g transform="translate(145,62)">
          <rect
            x="0"
            y="0"
            width="90"
            height="28"
            rx="6"
            fill="#1E1B4B"
            stroke="#818CF8"
            strokeWidth="1.5"
          />
          <circle cx="14" cy="14" r="3" fill="#34D399" />
          <rect
            x="26"
            y="12"
            width="48"
            height="4"
            rx="2"
            fill="#6366F1"
            opacity="0.8"
          />
          <rect
            x="0"
            y="34"
            width="90"
            height="28"
            rx="6"
            fill="#1E1B4B"
            stroke="#818CF8"
            strokeWidth="1.5"
          />
          <circle cx="14" cy="48" r="3" fill="#38BDF8" />
          <rect
            x="26"
            y="46"
            width="48"
            height="4"
            rx="2"
            fill="#818CF8"
            opacity="0.8"
          />
          <rect
            x="0"
            y="68"
            width="90"
            height="28"
            rx="6"
            fill="#1E1B4B"
            stroke="#818CF8"
            strokeWidth="1.5"
          />
          <circle cx="14" cy="82" r="3" fill="#A78BFA" />
          <rect
            x="26"
            y="80"
            width="48"
            height="4"
            rx="2"
            fill="#A78BFA"
            opacity="0.8"
          />
        </g>
        <g transform="translate(272,118)">
          <path
            d="M22 4 L40 12 V26 C40 37 32 45 22 50 C12 45 4 37 4 26 V12 L22 4Z"
            fill="#1E1B4B"
            fillOpacity="0.9"
            stroke="#C084FC"
            strokeWidth="1.5"
          />
          <rect x="16" y="24" width="12" height="10" rx="2" fill="#A855F7" />
          <path
            d="M19 24 V20 A3 3 0 0 1 25 20 V24"
            stroke="#E9D5FF"
            strokeWidth="1.5"
          />
        </g>
      </svg>
    </div>
  );
}

export default function HomePage() {
  const { isAr } = useAppPreferences();
  const [categories, setCategories] = useState<Category[]>([]);
  const [posts, setPosts] = useState<Post[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  const DirectionalArrow = isAr ? ArrowLeft : ArrowRight;

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        setHasError(false);
        const [catsRes, postsRes] = await Promise.all([
          getCategories(),
          getPosts("published"),
        ]);
        setCategories(Array.isArray(catsRes) ? catsRes : []);
        setPosts(Array.isArray(postsRes) ? postsRes : []);
      } catch {
        setHasError(true);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const getReadingTime = (post: Post) => {
    const text = isAr
      ? post.content_ar || post.excerpt_ar
      : post.content_en || post.excerpt_en;
    const words = (text ?? "").trim().split(/\s+/).filter(Boolean).length;
    const mins = Math.max(1, Math.ceil(words / 180));
    return isAr ? `${mins} د قراءة` : `${mins} min read`;
  };

  const featuredPost = posts.length > 0 ? posts[0] : null;

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCat =
        selectedCategory === null || post.category?.id === selectedCategory;
      if (!q) return matchesCat;
      const title = (
        (isAr ? post.title_ar : post.title_en) ?? ""
      ).toLowerCase();
      const excerpt = (
        (isAr ? post.excerpt_ar : post.excerpt_en) ?? ""
      ).toLowerCase();
      return matchesCat && (title.includes(q) || excerpt.includes(q));
    });
  }, [posts, selectedCategory, searchQuery, isAr]);

  const showFeatured =
    !loading &&
    featuredPost &&
    selectedCategory === null &&
    !searchQuery.trim();

  return (
    <div
      className={`min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900 dark:bg-[#09090B] dark:text-zinc-100 transition-colors duration-200 ${
        isAr ? "font-(--font-cairo)" : "font-(--font-inter)"
      }`}
    >
      <Navbar />

      <HeroSection
        isAr={isAr}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        posts={posts}
        categories={categories}
      />

      <main className="mx-auto flex-1 w-full max-w-6xl px-4 sm:px-6 py-10 space-y-10">
        {hasError && (
          <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-300">
            {isAr
              ? "تعذّر الاتصال بخادم Laravel API. تأكد من تشغيل الخادم."
              : "Unable to connect to the Laravel API server."}
          </div>
        )}

        {/* Metrics Strip */}
        <section
          id="metrics"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          <div className="flex items-center gap-3.5 rounded-xl border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#111114] p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-400">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm font-bold text-slate-900 dark:text-white">
                {loading ? "—" : posts.length}{" "}
                {isAr ? "مقال منشور" : "Published Articles"}
              </div>
              <div className="text-xs text-slate-500 dark:text-zinc-500">
                {isAr ? "مزامنة ثنائية اللغة" : "Bilingual Sync"}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3.5 rounded-xl border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#111114] p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-sky-500/10 text-sky-400">
              <Layers className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm font-bold text-slate-900 dark:text-white">
                {loading ? "—" : categories.length}{" "}
                {isAr ? "مجالات رئيسية" : "Core Domains"}
              </div>
              <div className="text-xs text-slate-500 dark:text-zinc-500">
                Backend, Frontend, DevOps
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3.5 rounded-xl border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#111114] p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/10 text-amber-400">
              <BookOpen className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm font-bold text-slate-900 dark:text-white">
                {loading ? "—" : posts.length * 2}{" "}
                {isAr ? "أدلة وشروحات" : "Guides & Manuals"}
              </div>
              <div className="text-xs text-slate-500 dark:text-zinc-500">
                {isAr ? "مسارات تفاعلية" : "Interactive paths"}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3.5 rounded-xl border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#111114] p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400">
              <Activity className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                <span
                  className={`h-2 w-2 rounded-full ${hasError ? "bg-rose-500" : "bg-emerald-500 animate-pulse"}`}
                />
                {hasError
                  ? isAr
                    ? "API: غير متصل"
                    : "API: Offline"
                  : isAr
                    ? "API: يعمل • 34ms"
                    : "API Status: Operational"}
              </div>
              <div className="text-xs text-slate-500 dark:text-zinc-500">
                Laravel 11 Endpoint
              </div>
            </div>
          </div>
        </section>

        {/* Featured Article Spotlight */}
        {showFeatured && featuredPost && (
          <section className="overflow-hidden rounded-2xl border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#111114] hover:border-indigo-500/40 transition shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-e border-slate-200 dark:border-[#27272A] overflow-hidden">
                {getImageUrl(featuredPost.featured_image) ? (
                  <img
                    src={getImageUrl(featuredPost.featured_image)!}
                    alt={isAr ? featuredPost.title_ar : featuredPost.title_en}
                    className="h-full min-h-[250px] w-full object-cover"
                  />
                ) : (
                  <FeaturedIllustration />
                )}
              </div>

              <div className="lg:col-span-7 flex flex-col justify-center p-7 sm:p-9 text-start">
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-amber-400">
                  <Zap className="h-3.5 w-3.5" />
                  <span>{isAr ? "مقال مميز" : "FEATURED ARTICLE"}</span>
                  {featuredPost.category && (
                    <>
                      <span className="text-zinc-600">•</span>
                      <span className="text-indigo-400">
                        {isAr
                          ? featuredPost.category.name_ar
                          : featuredPost.category.name_en}
                      </span>
                    </>
                  )}
                  <span className="text-zinc-600">•</span>
                  <span className="text-zinc-400">
                    {getReadingTime(featuredPost)}
                  </span>
                </div>

                <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white leading-snug">
                  {isAr ? featuredPost.title_ar : featuredPost.title_en}
                </h2>

                <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-zinc-400 line-clamp-2 leading-relaxed">
                  {isAr ? featuredPost.excerpt_ar : featuredPost.excerpt_en}
                </p>

                <div className="mt-6">
                  <Link
                    href={`/posts/${featuredPost.slug}`}
                    className="inline-flex items-center gap-2 rounded-lg bg-linear-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition"
                  >
                    {isAr ? "اقرأ المقال المميز" : "Read Featured Article"}
                    <DirectionalArrow className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Domain Filters + 3-Column Grid */}
        <section id="domains" className="space-y-6">
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white text-start">
              {isAr ? "تصفح حسب المجال" : "Browse by Domain"}
            </h2>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedCategory(null)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  selectedCategory === null
                    ? "bg-blue-600 text-white shadow-md shadow-blue-500/25"
                    : "border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#111114] text-slate-700 dark:text-zinc-300"
                }`}
              >
                {isAr ? "الكل" : "All"}
              </button>

              {categories.map((cat) => {
                const isActive = selectedCategory === cat.id;
                const meta = getCategoryMeta(cat.slug, cat.name_en);
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() =>
                      setSelectedCategory(isActive ? null : cat.id)
                    }
                    className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold transition cursor-pointer ${
                      isActive
                        ? "bg-blue-600 text-white shadow-md shadow-blue-500/25"
                        : "border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#111114] text-slate-700 dark:text-zinc-300 hover:border-zinc-600"
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${isActive ? "bg-white" : meta.dot}`}
                    />
                    {isAr ? cat.name_ar : cat.name_en}
                  </button>
                );
              })}
            </div>
          </div>

          <div id="articles">
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="h-80 rounded-2xl bg-slate-200/60 dark:bg-[#111114] animate-pulse"
                  />
                ))}
              </div>
            ) : filteredPosts.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[#27272A] bg-[#111114] py-16 text-center text-sm text-zinc-400">
                {isAr
                  ? "لا توجد مقالات مطابقة."
                  : "No matching articles found."}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredPosts.map((post) => (
                  <PostCard
                    key={post.id}
                    post={post}
                    isAr={isAr}
                    readingTime={getReadingTime(post)}
                  />
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
