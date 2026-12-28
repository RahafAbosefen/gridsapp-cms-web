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
  Globe,
  Layers,
  Moon,
  Sun,
  Zap,
} from "lucide-react";
import { getCategories, getPosts } from "@/lib/api";
import HeroSection from "@/components/HeroSection";
export interface Category {
  id: number;
  slug: string;
  name_en: string;
  name_ar: string;
  description_en?: string;
  description_ar?: string;
  posts_count?: number;
}

export interface Post {
  id: number;
  slug: string;
  title_en: string;
  title_ar: string;
  excerpt_en?: string;
  excerpt_ar?: string;
  content_en?: string;
  content_ar?: string;
  featured_image?: string | null;
  created_at?: string;
  category?: Category;
  user?: { name: string };
}

type CardKind = "frontend" | "devops" | "architecture" | "security" | "backend";

function getCategoryMeta(
  slug = "",
  name = "",
): {
  dot: string;
  badgeText: string;
  kind: CardKind;
  borderHover: string;
} {
  const key = `${slug} ${name}`.toLowerCase();

  if (
    key.includes("front") ||
    key.includes("next") ||
    key.includes("react") ||
    key.includes("css") ||
    key.includes("ui")
  ) {
    return {
      dot: "bg-sky-400",
      badgeText: "text-sky-400",
      kind: "frontend",
      borderHover: "hover:border-sky-500/40",
    };
  }
  if (
    key.includes("devops") ||
    key.includes("cloud") ||
    key.includes("docker") ||
    key.includes("deploy")
  ) {
    return {
      dot: "bg-emerald-400",
      badgeText: "text-emerald-400",
      kind: "devops",
      borderHover: "hover:border-emerald-500/40",
    };
  }
  if (
    key.includes("arch") ||
    key.includes("data") ||
    key.includes("sql") ||
    key.includes("schema")
  ) {
    return {
      dot: "bg-amber-400",
      badgeText: "text-amber-400",
      kind: "architecture",
      borderHover: "hover:border-amber-500/40",
    };
  }
  if (key.includes("sec") || key.includes("auth") || key.includes("sanctum")) {
    return {
      dot: "bg-rose-400",
      badgeText: "text-rose-400",
      kind: "security",
      borderHover: "hover:border-rose-500/40",
    };
  }
  return {
    dot: "bg-indigo-400",
    badgeText: "text-indigo-400",
    kind: "backend",
    borderHover: "hover:border-indigo-500/40",
  };
}

/** رسم توضيحي للمقال المميز */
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

/** رسومات كروت المقالات */
function ArticleBanner({
  kind,
  image,
  alt,
}: {
  kind: CardKind;
  image?: string | null;
  alt?: string;
}) {
  if (image) {
    return (
      <div className="relative aspect-16/9 w-full overflow-hidden border-b border-[#27272A] bg-[#0B0A16]">
        <img
          src={image.startsWith("http") ? image : `${API_BASE}${image}`}
          alt={alt || "Article banner"}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
    );
  }

  return (
    <div className="relative aspect-16/9 w-full overflow-hidden border-b border-[#27272A] bg-[#0B0A16] flex items-center justify-center">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(99,102,241,0.3),transparent_65%)]" />
      <svg
        viewBox="0 0 320 180"
        className="relative z-10 h-28 w-auto"
        fill="none"
      >
        <rect
          x="115"
          y="45"
          width="90"
          height="90"
          rx="18"
          fill="#1E1B4B"
          fillOpacity="0.8"
          stroke="#818CF8"
          strokeWidth="2"
        />
        <path
          d="M140 90 L155 105 L182 74"
          stroke="#A5B4FC"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

const API_BASE = (
  process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000/api"
).replace(/\/api\/?$/, "");

export default function HomePage() {
  const { lang, isAr, toggleLang, darkMode, toggleDarkMode } =
    useAppPreferences();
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
  const gridPosts = filteredPosts;

  return (
    <div
      className={`min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900 dark:bg-[#09090B] dark:text-zinc-100 transition-colors duration-200 ${
        isAr ? "font-(--font-cairo)" : "font-(--font-inter)"
      }`}
    >
      {/* Navbar */}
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

      {/* Hero Section - Multicolor Ambient Glow */}
      <HeroSection
        isAr={isAr}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        posts={posts}
        categories={categories}
      />
      {/* Main Content */}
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
            <div className="flex h-10 w-10 items-center justify-center rounded-lg  bg-sky-500/10 text-sky-400">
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
                {featuredPost.featured_image ? (
                  <img
                    src={
                      featuredPost.featured_image.startsWith("http")
                        ? featuredPost.featured_image
                        : `${API_BASE}${featuredPost.featured_image}`
                    }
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
            ) : gridPosts.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[#27272A] bg-[#111114] py-16 text-center text-sm text-zinc-400">
                {isAr
                  ? "لا توجد مقالات مطابقة."
                  : "No matching articles found."}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {gridPosts.map((post) => {
                  const meta = getCategoryMeta(
                    post.category?.slug,
                    post.category?.name_en,
                  );
                  return (
                    <article
                      key={post.id}
                      className={`group flex flex-col overflow-hidden rounded-2xl border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#111114] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl ${meta.borderHover}`}
                    >
                      <ArticleBanner
                        kind={meta.kind}
                        image={post.featured_image}
                        alt={isAr ? post.title_ar : post.title_en}
                      />
                      <div className="flex flex-1 flex-col justify-between p-5 text-start">
                        <div>
                          <div className="flex items-center gap-2 text-xs mb-2.5">
                            {post.category && (
                              <span
                                className={`font-semibold ${meta.badgeText}`}
                              >
                                {isAr
                                  ? post.category.name_ar
                                  : post.category.name_en}
                              </span>
                            )}
                            <span className="text-zinc-600">•</span>
                            <span className="text-zinc-400">
                              {getReadingTime(post)}
                            </span>
                          </div>
                          <h3 className="text-base font-bold text-slate-900 dark:text-white line-clamp-2 leading-snug group-hover:text-indigo-400 transition">
                            {isAr ? post.title_ar : post.title_en}
                          </h3>
                          <p className="mt-2 text-sm text-slate-600 dark:text-zinc-400 line-clamp-2">
                            {isAr ? post.excerpt_ar : post.excerpt_en}
                          </p>
                        </div>
                        <div className="mt-5 pt-4 border-t border-slate-100 dark:border-[#27272A]">
                          <Link
                            href={`/posts/${post.slug}`}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-400 hover:underline"
                          >
                            {isAr ? "اقرأ المقال" : "Read article"}
                            <DirectionalArrow className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200/80 dark:border-[#27272A] bg-white dark:bg-[#09090B] py-7">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 text-center text-xs text-slate-500 dark:text-zinc-400">
          © 2026{" "}
          <strong className="text-slate-800 dark:text-zinc-200">ProgDev</strong>{" "}
          — Developer Knowledge Hub | Laravel 11 API • Next.js 16 • TypeScript •
          Tailwind CSS
        </div>
      </footer>
    </div>
  );
}
