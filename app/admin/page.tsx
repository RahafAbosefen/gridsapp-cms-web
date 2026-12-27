"use client";

import { useEffect, useState, useMemo, FormEvent } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Edit3,
  FileText,
  Globe,
  Layers,
  LayoutDashboard,
  Loader2,
  LogOut,
  Menu,
  Moon,
  Plus,
  Search,
  ShieldCheck,
  Sparkles,
  Sun,
  Trash2,
  X,
  AlertCircle,
  BookOpen,
} from "lucide-react";
import { useAppPreferences } from "@/components/AppPreferencesProvider";
import {
  getPosts,
  getCategories,
  loginAdmin,
  logoutAdmin,
  createPost,
  updatePost,
  deletePost,
  type Post,
  type Category,
  type AdminUser,
  type PostPayload,
} from "@/lib/api";

const EMPTY_FORM: PostPayload = {
  title_en: "",
  title_ar: "",
  excerpt_en: "",
  excerpt_ar: "",
  content_en: "",
  content_ar: "",
  category_id: 1,
};

type ToastState = {
  type: "success" | "error";
  message: string;
} | null;

export default function AdminDashboardPage() {
  const { isAr, toggleLang, darkMode, toggleDarkMode } = useAppPreferences();
  const BackArrow = isAr ? ArrowRight : ArrowLeft;

  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<AdminUser | null>(null);
  const [authChecked, setAuthChecked] = useState(false);

  // Login Form
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState("");

  // Layout UI
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toast, setToast] = useState<ToastState>(null);

  // Posts & Categories
  const [posts, setPosts] = useState<Post[]>([]);
  const [postsLoading, setPostsLoading] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);
  const [categoriesLoading, setCategoriesLoading] = useState(false);

  // Filters
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<number | "all">(
    "all",
  );

  // Modal
  const [modalOpen, setModalOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<Post | null>(null);
  const [form, setForm] = useState<PostPayload>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [actionError, setActionError] = useState("");

  const showToast = (type: "success" | "error", message: string) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 3500);
  };

  useEffect(() => {
    const savedToken = localStorage.getItem("admin_token");
    const savedUser = localStorage.getItem("admin_user");
    if (savedToken) {
      setToken(savedToken);
      if (savedUser) {
        try {
          setUser(JSON.parse(savedUser));
        } catch {
          setUser(null);
        }
      }
    }
    setAuthChecked(true);
  }, []);

  const loadPosts = async () => {
    try {
      setPostsLoading(true);
      const data = await getPosts();
      setPosts(Array.isArray(data) ? data : []);
    } catch {
      setPosts([]);
    } finally {
      setPostsLoading(false);
    }
  };

  const loadCategories = async () => {
    try {
      setCategoriesLoading(true);
      const data = await getCategories();
      setCategories(Array.isArray(data) ? data : []);
    } catch {
      setCategories([]);
    } finally {
      setCategoriesLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      loadPosts();
      loadCategories();
    }
  }, [token]);

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const matchesCategory =
        selectedCategory === "all" || post.category?.id === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      if (!q) return matchesCategory;
      const inTitleEn = post.title_en?.toLowerCase().includes(q);
      const inTitleAr = post.title_ar?.toLowerCase().includes(q);
      const inSlug = post.slug?.toLowerCase().includes(q);
      return matchesCategory && (inTitleEn || inTitleAr || inSlug);
    });
  }, [posts, selectedCategory, searchQuery]);

  const publishedCount = posts.filter((p) => p.status === "published").length;
  const draftCount = posts.filter((p) => p.status === "draft").length;
  const activeCategoriesCount = new Set(
    posts.map((p) => p.category?.id).filter(Boolean),
  ).size;

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setLoginError("");
    try {
      setLoginLoading(true);
      const res = await loginAdmin(email, password);
      localStorage.setItem("admin_token", res.token);
      localStorage.setItem("admin_user", JSON.stringify(res.user));
      setToken(res.token);
      setUser(res.user);
      setPassword("");
      showToast(
        "success",
        isAr ? "تم تسجيل الدخول بنجاح" : "Signed in successfully",
      );
    } catch (err) {
      setLoginError(
        err instanceof Error
          ? err.message
          : isAr
            ? "بيانات الدخول غير صحيحة"
            : "Invalid credentials",
      );
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await logoutAdmin();
    } catch {
      // ignore network error on logout
    }
    localStorage.removeItem("admin_token");
    localStorage.removeItem("admin_user");
    setToken(null);
    setUser(null);
  };

  const openCreateModal = () => {
    setEditingPost(null);
    setForm({
      ...EMPTY_FORM,
      category_id: categories[0]?.id || 1,
    });
    setActionError("");
    setModalOpen(true);
  };

  const openEditModal = (post: Post) => {
    setEditingPost(post);
    setForm({
      title_en: post.title_en || "",
      title_ar: post.title_ar || "",
      excerpt_en: post.excerpt_en || "",
      excerpt_ar: post.excerpt_ar || "",
      content_en: post.content_en || "",
      content_ar: post.content_ar || "",
      category_id: post.category?.id || categories[0]?.id || 1,
    });
    setActionError("");
    setModalOpen(true);
  };

  const handleSavePost = async (e: FormEvent) => {
    e.preventDefault();
    setActionError("");
    try {
      setSaving(true);
      if (editingPost) {
        await updatePost(editingPost.id, form);
        showToast(
          "success",
          isAr ? "تم تحديث المقال بنجاح" : "Article updated successfully",
        );
      } else {
        await createPost(form);
        showToast(
          "success",
          isAr ? "تم إنشاء المقال بنجاح" : "Article created successfully",
        );
      }
      setModalOpen(false);
      await loadPosts();
    } catch (err) {
      setActionError(
        err instanceof Error
          ? err.message
          : isAr
            ? "حدث خطأ أثناء الحفظ"
            : "Failed to save article",
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    const confirmed = window.confirm(
      isAr
        ? "هل أنت متأكد من حذف هذا المقال؟"
        : "Are you sure you want to delete this article?",
    );
    if (!confirmed) return;

    try {
      await deletePost(id);
      setPosts((prev) => prev.filter((p) => p.id !== id));
      showToast("success", isAr ? "تم حذف المقال" : "Article deleted");
    } catch {
      showToast(
        "error",
        isAr ? "تعذّر حذف المقال" : "Failed to delete article",
      );
    }
  };

  if (!authChecked) {
    return (
      <div className="min-h-screen bg-[#09090B] flex items-center justify-center text-zinc-400 text-sm">
        <Loader2 className="h-5 w-5 animate-spin me-2" />
        {isAr ? "جاري التحقق..." : "Checking session..."}
      </div>
    );
  }

  /* ================= LOGIN SCREEN ================= */
  if (!token) {
    return (
      <div
        className={`min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900 dark:bg-[#09090B] dark:text-zinc-100 transition-colors ${
          isAr ? "font-(--font-cairo)" : "font-(--font-inter)"
        }`}
      >
        <div className="pointer-events-none fixed inset-0 overflow-hidden">
          <div className="absolute -top-40 start-1/2 -translate-x-1/2 h-96 w-[44rem] rounded-full bg-indigo-500/15 blur-3xl" />
        </div>

        <header className="relative z-10 mx-auto flex w-full items-center justify-between px-4 sm:px-6 h-16">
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
              onClick={toggleLang}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-slate-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/80 px-3 text-sm font-semibold backdrop-blur-md hover:border-slate-400 dark:hover:border-zinc-600 transition cursor-pointer"
            >
              <Globe className="h-3.5 w-3.5 text-indigo-500" />
              {isAr ? "EN" : "العربية"}
            </button>
            <button
              type="button"
              onClick={toggleDarkMode}
              aria-label="Toggle theme"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md hover:border-slate-400 dark:hover:border-zinc-600 transition cursor-pointer"
            >
              {darkMode ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>
          </div>
        </header>

        <main className="relative z-10 flex flex-1 items-center justify-center px-4 pb-16">
          <div className="w-full max-w-md rounded-2xl border border-slate-200/80 dark:border-zinc-800/80 bg-white/90 dark:bg-zinc-950/80 p-8 shadow-2xl backdrop-blur-xl space-y-6">
            <div className="space-y-2 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-lg shadow-indigo-500/25">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h1 className="text-xl font-bold tracking-tight">
                {isAr ? "GridsApp Hub — لوحة التحكم" : "GridsApp Hub Admin"}
              </h1>
              <p className="text-sm text-slate-500 dark:text-zinc-400">
                {isAr
                  ? "سجّل الدخول لإدارة المقالات والتصنيفات باللغتين"
                  : "Sign in to manage bilingual articles & categories"}
              </p>
            </div>

            {loginError && (
              <div className="flex items-center gap-2 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-sm text-rose-500">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{loginError}</span>
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-slate-700 dark:text-zinc-300">
                  {isAr ? "البريد الإلكتروني" : "Email Address"}
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@gridsapp.dev"
                  className="w-full rounded-lg border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-900/60 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-slate-700 dark:text-zinc-300">
                  {isAr ? "كلمة المرور" : "Password"}
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-lg border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-900/60 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition"
                />
              </div>

              <button
                type="submit"
                disabled={loginLoading}
                className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 disabled:opacity-60 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition cursor-pointer"
              >
                {loginLoading && <Loader2 className="h-4 w-4 animate-spin" />}
                {isAr ? "دخول للوحة التحكم" : "Sign In"}
              </button>
            </form>
          </div>
        </main>
      </div>
    );
  }

  /* ================= AUTHENTICATED DASHBOARD ================= */
  return (
    <div
      className={`min-h-screen flex bg-[#F8FAFC] text-slate-900 dark:bg-[#09090B] dark:text-zinc-100 transition-colors ${
        isAr ? "font-(--font-cairo)" : "font-(--font-inter)"
      }`}
    >
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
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
              <p className="text-sm font-bold tracking-tight">GridsApp Hub</p>
              <p className="text-xs font-medium text-slate-500 dark:text-zinc-500">
                {isAr ? "لوحة الإدارة" : "Admin Console"}
              </p>
            </div>
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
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
            onClick={() => setSelectedCategory("all")}
            className={`w-full flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition cursor-pointer ${
              selectedCategory === "all"
                ? "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20"
                : "text-slate-600 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-zinc-800/60"
            }`}
          >
            <LayoutDashboard className="h-4 w-4" />
            <span>{isAr ? "جميع المقالات" : "All Articles"}</span>
            <span className="ms-auto rounded-full bg-slate-200/80 dark:bg-zinc-800 px-2 py-0.5 text-xs font-semibold">
              {posts.length}
            </span>
          </button>

          <Link
            href="/"
            className="w-full flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-zinc-800/60 transition"
          >
            <BookOpen className="h-4 w-4" />
            <span>{isAr ? "عرض الموقع الرئيسي" : "Live Hub"}</span>
          </Link>

          {categories.length > 0 && (
            <>
              <div className="pt-5 px-3 py-2 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                {isAr ? "التصنيفات" : "Categories"}
              </div>
              <div className="space-y-0.5">
                {categories.map((cat) => {
                  const count = posts.filter(
                    (p) => p.category?.id === cat.id,
                  ).length;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        setSelectedCategory(cat.id);
                        setSidebarOpen(false);
                      }}
                      className={`w-full flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition cursor-pointer ${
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
                  );
                })}
              </div>
            </>
          )}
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
                {user?.email || "admin@gridsapp.dev"}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="w-full inline-flex items-center justify-center gap-2 rounded-lg border border-rose-500/20 bg-rose-500/5 hover:bg-rose-500/15 py-2 text-sm font-semibold text-rose-500 transition cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>{isAr ? "تسجيل الخروج" : "Sign Out"}</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-slate-200/80 dark:border-zinc-800/80 bg-white/80 dark:bg-[#09090B]/80 px-4 sm:px-6 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden rounded-lg border border-slate-200 dark:border-zinc-800 p-2 hover:bg-slate-100 dark:hover:bg-zinc-900"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div className="hidden sm:flex items-center gap-2 text-sm text-slate-500 dark:text-zinc-400">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
              <span>
                {isAr
                  ? "متصل عبر Laravel Sanctum"
                  : "Connected via Laravel Sanctum"}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleLang}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 text-sm font-semibold hover:border-slate-400 dark:hover:border-zinc-600 transition cursor-pointer"
            >
              <Globe className="h-3.5 w-3.5 text-indigo-500" />
              {isAr ? "EN" : "العربية"}
            </button>

            <button
              type="button"
              onClick={toggleDarkMode}
              aria-label="Toggle theme"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:border-slate-400 dark:hover:border-zinc-600 transition cursor-pointer"
            >
              {darkMode ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>

            <button
              type="button"
              onClick={openCreateModal}
              className="inline-flex h-9 items-center gap-1.5 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 px-4 text-sm font-semibold text-white shadow-md shadow-indigo-500/20 transition cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>{isAr ? "مقال جديد" : "New Article"}</span>
            </button>
          </div>
        </header>

        {/* Dashboard Body */}
        <main className="mx-auto w-full px-4 sm:px-6 py-8 space-y-6">
          {/* Heading */}
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight">
              {isAr ? "إدارة المحتوى" : "Content Overview"}
            </h1>
            <p className="mt-1 text-sm text-slate-500 dark:text-zinc-400">
              {isAr
                ? `أهلاً ${user?.name || "Admin"} — تحكم كامل بالمقالات والتصنيفات ثنائية اللغة.`
                : `Welcome back, ${user?.name || "Admin"} — manage your bilingual knowledge hub.`}
            </p>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-xl border border-slate-200/80 dark:border-zinc-800/80 bg-white dark:bg-[#111114] p-5 space-y-2 shadow-sm">
              <div className="flex items-center justify-between text-sm text-slate-500 dark:text-zinc-400">
                <span>{isAr ? "إجمالي المقالات" : "Total Articles"}</span>
                <FileText className="h-4 w-4 text-indigo-500" />
              </div>
              <p className="text-3xl font-bold tracking-tight">
                {posts.length}
              </p>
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

          {/* Search & Category Pills */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative w-full sm:w-80">
              <Search className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 dark:text-zinc-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  isAr
                    ? "ابحث بالعنوان أو الـ Slug..."
                    : "Search by title or slug..."
                }
                className="w-full rounded-lg border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#111114] ps-9 pe-3 py-2 text-sm outline-none focus:border-indigo-500 transition"
              />
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
              <button
                type="button"
                onClick={() => setSelectedCategory("all")}
                className={`shrink-0 rounded-full px-3 py-1 text-sm font-medium transition cursor-pointer ${
                  selectedCategory === "all"
                    ? "bg-slate-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                    : "border border-slate-200 dark:border-zinc-800 text-slate-600 dark:text-zinc-400 hover:border-slate-400 dark:hover:border-zinc-600"
                }`}
              >
                {isAr ? "الكل" : "All"}
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`shrink-0 rounded-full px-3 py-1 text-sm font-medium transition cursor-pointer ${
                    selectedCategory === cat.id
                      ? "bg-indigo-600 text-white"
                      : "border border-slate-200 dark:border-zinc-800 text-slate-600 dark:text-zinc-400 hover:border-slate-400 dark:hover:border-zinc-600"
                  }`}
                >
                  {isAr ? cat.name_ar : cat.name_en}
                </button>
              ))}
            </div>
          </div>

          {/* Articles Table */}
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
                    <th className="px-5 py-3.5 font-semibold text-start">
                      Slug
                    </th>
                    <th className="px-5 py-3.5 font-semibold text-end">
                      {isAr ? "إجراءات" : "Actions"}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/70 dark:divide-zinc-800/70">
                  {postsLoading ? (
                    <tr>
                      <td
                        colSpan={5}
                        className="px-5 py-12 text-center text-slate-500 dark:text-zinc-400"
                      >
                        <Loader2 className="h-5 w-5 animate-spin inline me-2" />
                        {isAr
                          ? "جاري تحميل المقالات..."
                          : "Loading articles..."}
                      </td>
                    </tr>
                  ) : filteredPosts.length === 0 ? (
                    <tr>
                      <td
                        colSpan={5}
                        className="px-5 py-12 text-center text-slate-500 dark:text-zinc-400"
                      >
                        {isAr
                          ? "لا توجد مقالات مطابقة للبحث."
                          : "No matching articles found."}
                      </td>
                    </tr>
                  ) : (
                    filteredPosts.map((post) => (
                      <tr
                        key={post.id}
                        className="group hover:bg-slate-50/80 dark:hover:bg-white/[0.02] transition"
                      >
                        <td className="px-5 py-4">
                          <p className="font-semibold text-slate-900 dark:text-zinc-100">
                            {isAr ? post.title_ar : post.title_en}
                          </p>
                          {(isAr ? post.excerpt_ar : post.excerpt_en) && (
                            <p className="mt-0.5 line-clamp-1 text-sm text-slate-500 dark:text-zinc-500">
                              {isAr ? post.excerpt_ar : post.excerpt_en}
                            </p>
                          )}
                        </td>
                        <td className="px-5 py-4">
                          <span className="inline-flex rounded-full border border-indigo-500/25 bg-indigo-500/10 px-2.5 py-0.5 text-sm font-medium text-indigo-600 dark:text-indigo-400">
                            {post.category
                              ? isAr
                                ? post.category.name_ar
                                : post.category.name_en
                              : "-"}
                          </span>
                        </td>
                        <td className="px-5 py-4">
                          {post.status === "draft" ? (
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 px-2.5 py-0.5 text-sm font-medium text-amber-600 dark:text-amber-400">
                              <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                              {isAr ? "مسودة" : "Draft"}
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-sm font-medium text-emerald-600 dark:text-emerald-400">
                              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                              {isAr ? "منشور" : "Published"}
                            </span>
                          )}
                        </td>
                        <td className="px-5 py-4 text-sm text-slate-500 dark:text-zinc-500 font-mono">
                          {post.slug}
                        </td>
                        <td className="px-5 py-4">
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              type="button"
                              onClick={() => openEditModal(post)}
                              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 dark:border-zinc-800 hover:border-indigo-500 hover:bg-indigo-500/10 hover:text-indigo-500 transition cursor-pointer"
                              title={isAr ? "تعديل" : "Edit"}
                            >
                              <Edit3 className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDelete(post.id)}
                              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 dark:border-zinc-800 hover:border-rose-500 hover:bg-rose-500/10 hover:text-rose-500 transition cursor-pointer"
                              title={isAr ? "حذف" : "Delete"}
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>

      {/* Create / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-5 backdrop-blur-sm">
          <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#111114] p-6 shadow-2xl space-y-5">
            <div className="flex items-center justify-between border-b border-slate-200/80 dark:border-zinc-800/80 pb-4">
              <div>
                <h2 className="text-lg font-bold">
                  {editingPost
                    ? isAr
                      ? "تعديل المقال"
                      : "Edit Article"
                    : isAr
                      ? "إضافة مقال جديد"
                      : "Create New Article"}
                </h2>
                <p className="text-sm text-slate-500 dark:text-zinc-400">
                  {isAr
                    ? "أدخل المحتوى باللغتين؛ الـ Slug يتولّد تلقائياً."
                    : "Fill in bilingual content; a unique slug is generated automatically."}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-zinc-800 transition cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {actionError && (
              <div className="flex items-center gap-2 rounded-lg border border-rose-500/30 bg-rose-500/10 px-4 py-2.5 text-sm text-rose-500">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{actionError}</span>
              </div>
            )}

            <form onSubmit={handleSavePost} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-slate-700 dark:text-zinc-300">
                    Title (EN)
                  </label>
                  <input
                    required
                    value={form.title_en}
                    onChange={(e) =>
                      setForm({ ...form, title_en: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-[#09090B] px-3 py-2 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-slate-700 dark:text-zinc-300">
                    العنوان (AR)
                  </label>
                  <input
                    required
                    dir="rtl"
                    value={form.title_ar}
                    onChange={(e) =>
                      setForm({ ...form, title_ar: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-[#09090B] px-3 py-2 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-slate-700 dark:text-zinc-300">
                    Excerpt (EN)
                  </label>
                  <input
                    value={form.excerpt_en}
                    onChange={(e) =>
                      setForm({ ...form, excerpt_en: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-[#09090B] px-3 py-2 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-slate-700 dark:text-zinc-300">
                    الملخص (AR)
                  </label>
                  <input
                    dir="rtl"
                    value={form.excerpt_ar}
                    onChange={(e) =>
                      setForm({ ...form, excerpt_ar: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-[#09090B] px-3 py-2 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-slate-700 dark:text-zinc-300">
                  Content (EN)
                </label>
                <textarea
                  required
                  rows={4}
                  value={form.content_en}
                  onChange={(e) =>
                    setForm({ ...form, content_en: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-[#09090B] px-3 py-2 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-slate-700 dark:text-zinc-300">
                  المحتوى (AR)
                </label>
                <textarea
                  required
                  dir="rtl"
                  rows={4}
                  value={form.content_ar}
                  onChange={(e) =>
                    setForm({ ...form, content_ar: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-[#09090B] px-3 py-2 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-slate-700 dark:text-zinc-300">
                  {isAr ? "التصنيف" : "Category"}
                </label>
                <select
                  required
                  disabled={categoriesLoading}
                  value={form.category_id}
                  onChange={(e) =>
                    setForm({ ...form, category_id: Number(e.target.value) })
                  }
                  className="w-full sm:w-72 rounded-lg border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-[#09090B] px-3 py-2 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 disabled:opacity-60 transition"
                >
                  {categories.length === 0 ? (
                    <option value={form.category_id}>
                      {categoriesLoading
                        ? isAr
                          ? "جاري تحميل التصنيفات..."
                          : "Loading categories..."
                        : isAr
                          ? "لا توجد تصنيفات"
                          : "No categories found"}
                    </option>
                  ) : (
                    categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {isAr ? cat.name_ar : cat.name_en}
                      </option>
                    ))
                  )}
                </select>
              </div>

              <div className="flex items-center justify-end gap-3 border-t border-slate-200/80 dark:border-zinc-800/80 pt-4">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-lg border border-slate-200 dark:border-zinc-800 px-4 py-2 text-sm font-medium hover:bg-slate-100 dark:hover:bg-zinc-800/60 transition cursor-pointer"
                >
                  {isAr ? "إلغاء" : "Cancel"}
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 disabled:opacity-60 px-5 py-2 text-sm font-semibold text-white shadow-md shadow-indigo-500/20 transition cursor-pointer"
                >
                  {saving && <Loader2 className="h-4 w-4 animate-spin" />}
                  {isAr ? "حفظ المقال" : "Save Article"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div
          className={`fixed bottom-5 end-5 z-[60] flex items-center gap-2.5 rounded-xl border px-4 py-3 text-sm font-medium shadow-xl backdrop-blur-md transition ${
            toast.type === "success"
              ? "border-emerald-500/30 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
              : "border-rose-500/30 bg-rose-500/15 text-rose-700 dark:text-rose-300"
          }`}
        >
          {toast.type === "success" ? (
            <CheckCircle2 className="h-4 w-4 shrink-0" />
          ) : (
            <AlertCircle className="h-4 w-4 shrink-0" />
          )}
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}
