"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useAppPreferences } from "@/components/AppPreferencesProvider";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  Clock,
  Globe,
  Moon,
  Share2,
  Sparkles,
  Sun,
  User,
  BookOpen,
} from "lucide-react";
import { getPosts, type Post } from "@/lib/api";

type CardKind = "frontend" | "devops" | "architecture" | "security" | "backend";

function getCategoryMeta(
  slug = "",
  name = "",
): {
  kind: CardKind;
  badge: string;
  glow: string;
  borderHover: string;
  accentText: string;
} {
  const key = `${slug} ${name}`.toLowerCase();

  if (
    key.includes("front") ||
    key.includes("next") ||
    key.includes("react") ||
    key.includes("ui")
  ) {
    return {
      kind: "frontend",
      badge: "border-sky-500/30 bg-sky-500/10 text-sky-400",
      glow: "from-sky-500/20 via-indigo-500/10 to-transparent",
      borderHover: "hover:border-sky-500/40",
      accentText: "text-sky-400",
    };
  }
  if (
    key.includes("devops") ||
    key.includes("cloud") ||
    key.includes("docker") ||
    key.includes("deploy")
  ) {
    return {
      kind: "devops",
      badge: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
      glow: "from-emerald-500/20 via-teal-500/10 to-transparent",
      borderHover: "hover:border-emerald-500/40",
      accentText: "text-emerald-400",
    };
  }
  if (
    key.includes("arch") ||
    key.includes("data") ||
    key.includes("sql") ||
    key.includes("schema")
  ) {
    return {
      kind: "architecture",
      badge: "border-amber-500/30 bg-amber-500/10 text-amber-400",
      glow: "from-amber-500/20 via-orange-500/10 to-transparent",
      borderHover: "hover:border-amber-500/40",
      accentText: "text-amber-400",
    };
  }
  if (key.includes("sec") || key.includes("auth") || key.includes("sanctum")) {
    return {
      kind: "security",
      badge: "border-rose-500/30 bg-rose-500/10 text-rose-400",
      glow: "from-rose-500/20 via-purple-500/10 to-transparent",
      borderHover: "hover:border-rose-500/40",
      accentText: "text-rose-400",
    };
  }
  return {
    kind: "backend",
    badge: "border-indigo-500/30 bg-indigo-500/10 text-indigo-400",
    glow: "from-indigo-500/25 via-violet-500/10 to-transparent",
    borderHover: "hover:border-indigo-500/40",
    accentText: "text-indigo-400",
  };
}

/** بنر SVG سينمائي يتغيّر حسب تصنيف المقال */
function HeroVisual({ kind }: { kind: CardKind }) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-200 dark:border-[#27272A] bg-[#080911] shadow-2xl">
      {/* توهج خلفي */}
      <div
        className={`absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(56,189,248,0.22),transparent_55%)]`}
      />
      <div
        className={`absolute inset-0 ${
          kind === "devops"
            ? "bg-[radial-gradient(circle_at_70%_50%,rgba(16,185,129,0.28),transparent_60%)]"
            : kind === "architecture"
              ? "bg-[radial-gradient(circle_at_70%_50%,rgba(245,158,11,0.28),transparent_60%)]"
              : kind === "security"
                ? "bg-[radial-gradient(circle_at_70%_50%,rgba(244,63,94,0.25),transparent_60%)]"
                : "bg-[radial-gradient(circle_at_70%_50%,rgba(99,102,241,0.32),transparent_60%)]"
        }`}
      />
      {/* شبكة هندسية */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(148,163,184,0.28) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.28) 1px, transparent 1px)",
          backgroundSize: "30px 30px",
        }}
      />

      <div className="relative z-10 flex h-56 sm:h-72 w-full items-center justify-center px-6">
        {kind === "frontend" ? (
          <svg
            viewBox="0 0 420 200"
            className="h-44 sm:h-52 w-auto"
            fill="none"
          >
            <g transform="translate(210,100)">
              <ellipse rx="78" ry="28" stroke="#38BDF8" strokeWidth="2.5" />
              <ellipse
                rx="78"
                ry="28"
                stroke="#818CF8"
                strokeWidth="2.2"
                transform="rotate(60)"
              />
              <ellipse
                rx="78"
                ry="28"
                stroke="#34D399"
                strokeWidth="2.2"
                transform="rotate(120)"
              />
              <circle
                r="10"
                fill="#E0F2FE"
                className="drop-shadow-[0_0_16px_#38BDF8]"
              />
            </g>
            <rect
              x="35"
              y="38"
              width="74"
              height="44"
              rx="10"
              fill="#0F172A"
              stroke="#38BDF8"
              strokeWidth="1.5"
              opacity="0.9"
            />
            <rect x="48" y="52" width="46" height="5" rx="2.5" fill="#38BDF8" />
            <rect x="48" y="64" width="32" height="4" rx="2" fill="#475569" />
            <rect
              x="310"
              y="118"
              width="74"
              height="44"
              rx="10"
              fill="#0F172A"
              stroke="#818CF8"
              strokeWidth="1.5"
              opacity="0.9"
            />
            <rect
              x="323"
              y="132"
              width="46"
              height="5"
              rx="2.5"
              fill="#818CF8"
            />
            <rect x="323" y="144" width="28" height="4" rx="2" fill="#475569" />
          </svg>
        ) : (
          <svg
            viewBox="0 0 420 200"
            className="h-44 sm:h-52 w-auto"
            fill="none"
          >
            <path
              d="M110 110 H165 M255 110 H310 M210 38 V62"
              stroke="#60A5FA"
              strokeWidth="1.8"
              strokeDasharray="5 5"
              opacity="0.8"
            />
            {/* نود يسار */}
            <g transform="translate(52,82)">
              <rect
                width="58"
                height="58"
                rx="14"
                fill="#0F172A"
                stroke="#38BDF8"
                strokeWidth="1.6"
              />
              <text
                x="29"
                y="34"
                textAnchor="middle"
                fill="#7DD3FC"
                fontSize="13"
                fontWeight="700"
              >
                AR
              </text>
            </g>
            {/* سيرفر مركزي */}
            <g transform="translate(165,62)">
              <rect
                x="0"
                y="0"
                width="90"
                height="28"
                rx="7"
                fill="#1E1B4B"
                stroke="#818CF8"
                strokeWidth="1.6"
              />
              <circle cx="15" cy="14" r="3.5" fill="#34D399" />
              <rect
                x="27"
                y="11"
                width="46"
                height="5"
                rx="2.5"
                fill="#818CF8"
              />

              <rect
                x="0"
                y="35"
                width="90"
                height="28"
                rx="7"
                fill="#1E1B4B"
                stroke="#38BDF8"
                strokeWidth="1.6"
              />
              <circle cx="15" cy="49" r="3.5" fill="#38BDF8" />
              <rect
                x="27"
                y="46"
                width="46"
                height="5"
                rx="2.5"
                fill="#38BDF8"
              />

              <rect
                x="0"
                y="70"
                width="90"
                height="28"
                rx="7"
                fill="#1E1B4B"
                stroke="#F59E0B"
                strokeWidth="1.6"
              />
              <circle cx="15" cy="84" r="3.5" fill="#FBBF24" />
              <rect
                x="27"
                y="81"
                width="46"
                height="5"
                rx="2.5"
                fill="#F59E0B"
              />
            </g>
            {/* نود يمين */}
            <g transform="translate(310,82)">
              <rect
                width="58"
                height="58"
                rx="14"
                fill="#0F172A"
                stroke="#A78BFA"
                strokeWidth="1.6"
              />
              <text
                x="29"
                y="34"
                textAnchor="middle"
                fill="#C4B5FD"
                fontSize="13"
                fontWeight="700"
              >
                EN
              </text>
            </g>
          </svg>
        )}
      </div>
    </div>
  );
}

function PostDetailsContent() {
  const params = useParams();
  const slug = typeof params?.slug === "string" ? params.slug : "";

  const { lang, isAr, toggleLang, darkMode, toggleDarkMode } =
    useAppPreferences();
  const [post, setPost] = useState<Post | null>(null);
  const [relatedPosts, setRelatedPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [copied, setCopied] = useState(false);

  const BackArrow = isAr ? ArrowRight : ArrowLeft;
  const ForwardArrow = isAr ? ArrowLeft : ArrowRight;

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(
        Math.min(100, Math.max(0, (window.scrollY / totalHeight) * 100)),
      );
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    async function loadPost() {
      try {
        setLoading(true);
        setNotFound(false);
        const allPosts = await getPosts();
        const list: Post[] = Array.isArray(allPosts) ? allPosts : [];
        const found = list.find((p) => p.slug === slug);

        if (!found) {
          setNotFound(true);
        } else {
          setPost(found);
          setRelatedPosts(list.filter((p) => p.id !== found.id).slice(0, 2));
        }
      } catch {
        setNotFound(true);
      } finally {
        setLoading(false);
      }
    }
    if (slug) loadPost();
  }, [slug]);

  const getReadingTime = (p: Post) => {
    const text = isAr
      ? p.content_ar || p.excerpt_ar
      : p.content_en || p.excerpt_en;
    const words = (text ?? "").trim().split(/\s+/).filter(Boolean).length;
    const mins = Math.max(1, Math.ceil(words / 180));
    return isAr ? `${mins} د قراءة` : `${mins} min read`;
  };

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return isAr ? "محدّث" : "Updated";
    try {
      return new Intl.DateTimeFormat(isAr ? "ar-EG" : "en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      }).format(new Date(dateStr));
    } catch {
      return dateStr;
    }
  };

  const handleCopyLink = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const meta = getCategoryMeta(post?.category?.slug, post?.category?.name_en);

  return (
    <div
      className={`min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900 dark:bg-[#09090B] dark:text-zinc-100 transition-colors duration-200 ${
        isAr ? "font-(--font-cairo)" : "font-(--font-inter)"
      }`}
    >
      {/* Reading Progress Bar */}
      <div className="fixed top-0 inset-x-0 z-50 h-1 bg-transparent">
        <div
          className="h-full bg-linear-to-r from-sky-400 via-indigo-500 to-amber-400 transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 dark:border-[#27272A] bg-white/80 dark:bg-[#09090B]/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-4xl items-center justify-between gap-4 px-4 sm:px-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white transition"
          >
            <BackArrow className="h-4 w-4" />
            <span>{isAr ? "العودة للرئيسية" : "Back to Hub"}</span>
          </Link>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#111114] px-3 text-xs font-medium text-slate-700 dark:text-zinc-300 hover:border-slate-400 dark:hover:border-zinc-600 transition cursor-pointer"
            >
              {copied ? (
                <Check className="h-3.5 w-3.5 text-emerald-500" />
              ) : (
                <Share2 className="h-3.5 w-3.5" />
              )}
              <span className="hidden sm:inline">
                {copied
                  ? isAr
                    ? "تم النسخ"
                    : "Copied"
                  : isAr
                    ? "مشاركة"
                    : "Share"}
              </span>
            </button>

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
          </div>
        </div>
      </header>

      {/* Ambient Top Glow */}
      <div className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 start-1/4 h-72 w-72 rounded-full bg-indigo-500/20 blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 end-1/4 h-72 w-72 rounded-full bg-sky-500/15 blur-[110px]"
        />

        <main className="relative mx-auto flex-1 w-full max-w-4xl px-4 sm:px-6 py-12">
          {loading ? (
            <div className="space-y-6 animate-pulse">
              <div className="h-6 w-32 rounded-full bg-slate-200 dark:bg-[#111114]" />
              <div className="h-12 w-3/4 rounded-xl bg-slate-200 dark:bg-[#111114]" />
              <div className="h-64 w-full rounded-2xl bg-slate-200 dark:bg-[#111114]" />
            </div>
          ) : notFound || !post ? (
            <div className="rounded-2xl border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#111114] p-12 text-center">
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
                {isAr ? "المقال غير موجود" : "Article Not Found"}
              </h1>
              <Link
                href="/"
                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 px-5 py-2.5 text-sm font-semibold text-white transition"
              >
                <BackArrow className="h-4 w-4" />
                {isAr ? "العودة للرئيسية" : "Return Home"}
              </Link>
            </div>
          ) : (
            <article className="space-y-8 text-start">
              {/* Header */}
              <header className="space-y-5">
                <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
                  {post.category && (
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 ${meta.badge}`}
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      {isAr ? post.category.name_ar : post.category.name_en}
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1.5 text-slate-500 dark:text-zinc-400">
                    <Clock className="h-3.5 w-3.5" />
                    {getReadingTime(post)}
                  </span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.2] bg-linear-to-r from-slate-900 via-indigo-900 to-indigo-600 dark:from-white dark:via-zinc-100 dark:to-sky-300 bg-clip-text text-transparent">
                  {isAr ? post.title_ar : post.title_en}
                </h1>

                {(isAr ? post.excerpt_ar : post.excerpt_en) && (
                  <p className="text-lg text-slate-600 dark:text-zinc-400 leading-relaxed">
                    {isAr ? post.excerpt_ar : post.excerpt_en}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-5 pt-1 text-xs text-slate-500 dark:text-zinc-400">
                  <div className="inline-flex items-center gap-2">
                    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo-500/15 text-indigo-400">
                      <User className="h-3.5 w-3.5" />
                    </div>
                    <span className="font-medium text-slate-800 dark:text-zinc-200">
                      {(post as { user?: { name: string } }).user?.name ||
                        (isAr ? "فريق التحرير" : "Engineering Team")}
                    </span>
                  </div>

                  <div className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>
                      {formatDate((post as { created_at?: string }).created_at)}
                    </span>
                  </div>
                </div>
              </header>

              {/* Dynamic SVG Hero Banner */}
              <HeroVisual kind={meta.kind} />

              {/* Article Body */}
              <div className="rounded-2xl border border-slate-200 dark:border-[#27272A] bg-white/90 dark:bg-[#111114]/90 p-6 sm:p-10 shadow-xl space-y-6">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-400">
                  <BookOpen className="h-4 w-4" />
                  <span>{isAr ? "محتوى المقال" : "Article Content"}</span>
                </div>

                <div className="whitespace-pre-line text-base sm:text-[17px] leading-8 text-slate-700 dark:text-zinc-300">
                  {isAr
                    ? post.content_ar || post.excerpt_ar
                    : post.content_en || post.excerpt_en}
                </div>
              </div>

              {/* Related Articles */}
              {relatedPosts.length > 0 && (
                <section className="pt-4 space-y-5">
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                    {isAr ? "مقالات ذات صلة" : "Continue Reading"}
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {relatedPosts.map((rp) => {
                      const rm = getCategoryMeta(
                        rp.category?.slug,
                        rp.category?.name_en,
                      );
                      return (
                        <Link
                          key={rp.id}
                          href={`/posts/${rp.slug}`}
                          className={`group overflow-hidden rounded-xl border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#111114] transition flex flex-col justify-between ${rm.borderHover}`}
                        >
                          <div
                            className={`h-1.5 w-full bg-linear-to-r ${rm.glow.replace("/20", "").replace("/25", "").replace("/10", "/60")}`}
                          />
                          <div className="p-5 flex-1 flex flex-col justify-between">
                            <div>
                              {rp.category && (
                                <span
                                  className={`text-[11px] font-semibold ${rm.accentText}`}
                                >
                                  {isAr
                                    ? rp.category.name_ar
                                    : rp.category.name_en}
                                </span>
                              )}
                              <h3 className="mt-1.5 text-sm font-bold text-slate-900 dark:text-white group-hover:text-indigo-400 transition line-clamp-2">
                                {isAr ? rp.title_ar : rp.title_en}
                              </h3>
                            </div>
                            <span
                              className={`mt-4 inline-flex items-center gap-1 text-xs font-semibold ${rm.accentText}`}
                            >
                              {isAr ? "اقرأ المقال" : "Read article"}
                              <ForwardArrow className="h-3.5 w-3.5" />
                            </span>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </section>
              )}
            </article>
          )}
        </main>
      </div>

      {/* Footer */}
      <footer className="border-t border-slate-200/80 dark:border-[#27272A] bg-white dark:bg-[#09090B] py-7">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 text-center text-xs text-slate-500 dark:text-zinc-400">
          © 2026{" "}
          <strong className="text-slate-800 dark:text-zinc-200">
            GridsApp Hub
          </strong>{" "}
          — Bilingual Headless CMS | Laravel 11 API • Next.js 16 • TypeScript •
          Tailwind CSS
        </div>
      </footer>
    </div>
  );
}
export default function PostDetailsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#09090B] flex items-center justify-center text-zinc-400 text-sm">
          Loading article...
        </div>
      }
    >
      <PostDetailsContent />
    </Suspense>
  );
}
