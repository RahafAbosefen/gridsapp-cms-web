"use client";

import { useEffect, useState, useMemo, FormEvent } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Globe,
  Loader2,
  Menu,
  Moon,
  Plus,
  Search,
  ShieldCheck,
  Sun,
} from "lucide-react";
import { useAppPreferences } from "@/components/AppPreferencesProvider";
import { ConfirmDeleteModal } from "@/components/ConfirmDeleteModal";
import { AdminLogin } from "@/components/admin/AdminLogin";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { StatsCards } from "@/components/admin/StatsCards";
import { PostModal } from "@/components/admin/PostModal";
import { CategoryModal } from "@/components/admin/CategoryModal";
import { ArticlesTable } from "@/components/admin/ArticlesTable";
import {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
  loginAdmin,
  logoutAdmin,
  createPost,
  updatePost,
  deletePost,
  getPostsPaginated,
  type Post,
  type Category,
  type CategoryPayload,
  type AdminUser,
  type PostPayload,
} from "@/lib/api";
import { getImageUrl } from "@/lib/utils";

const EMPTY_FORM: PostPayload = {
  title_en: "",
  title_ar: "",
  excerpt_en: "",
  excerpt_ar: "",
  content_en: "",
  content_ar: "",
  status: "published",
  category_id: 1,
};

type ToastState = {
  type: "success" | "error";
  message: string;
} | null;

type DeleteTarget =
  | { type: "category"; item: Category }
  | { type: "post"; item: Post }
  | null;

export default function AdminDashboardPage() {
  const { isAr, toggleLang, darkMode, toggleDarkMode } = useAppPreferences();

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
  const [currentPage, setCurrentPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [totalPosts, setTotalPosts] = useState(0);

  // Filters
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<number | "all">(
    "all",
  );
  const [selectedStatus, setSelectedStatus] = useState<
    "all" | "published" | "draft"
  >("all");

  // Post Modal
  const [modalOpen, setModalOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<Post | null>(null);
  const [form, setForm] = useState<PostPayload>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [actionError, setActionError] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  // Category Modal
  const [catModalOpen, setCatModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [catForm, setCatForm] = useState<CategoryPayload>({
    name_en: "",
    name_ar: "",
    slug: "",
    description_en: "",
    description_ar: "",
  });
  const [catSaving, setCatSaving] = useState(false);
  const [catError, setCatError] = useState("");

  // Delete Modal
  const [deleteTarget, setDeleteTarget] = useState<DeleteTarget>(null);
  const [deleting, setDeleting] = useState(false);

  const showToast = (type: "success" | "error", message: string) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 3500);
  };

  useEffect(() => {
    const savedToken = localStorage.getItem("admin_token");
    const savedUser = localStorage.getItem("admin_user");
    queueMicrotask(() => {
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
    });
  }, []);

  const loadPosts = async (page = currentPage) => {
    try {
      setPostsLoading(true);
      const res = await getPostsPaginated({ page });
      setPosts(Array.isArray(res.data) ? res.data : []);
      setCurrentPage(res.current_page || 1);
      setLastPage(res.last_page || 1);
      setTotalPosts(res.total || 0);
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
    if (!token) return;
    queueMicrotask(() => {
      loadPosts(currentPage);
      loadCategories();
    });
  }, [token, currentPage]);

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const matchesCategory =
        selectedCategory === "all" || post.category?.id === selectedCategory;
      const matchesStatus =
        selectedStatus === "all" ||
        (post.status || "published") === selectedStatus;
      const q = searchQuery.trim().toLowerCase();
      if (!q) return matchesCategory && matchesStatus;
      const inTitleEn = post.title_en?.toLowerCase().includes(q);
      const inTitleAr = post.title_ar?.toLowerCase().includes(q);
      const inSlug = post.slug?.toLowerCase().includes(q);
      return (
        matchesCategory && matchesStatus && (inTitleEn || inTitleAr || inSlug)
      );
    });
  }, [posts, selectedCategory, selectedStatus, searchQuery]);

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

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    try {
      setDeleting(true);
      if (deleteTarget.type === "category") {
        await deleteCategory(deleteTarget.item.id);
        setCategories((prev) =>
          prev.filter((c) => c.id !== deleteTarget.item.id),
        );
        if (selectedCategory === deleteTarget.item.id) {
          setSelectedCategory("all");
        }
        showToast("success", isAr ? "تم حذف التصنيف" : "Category deleted");
      } else {
        await deletePost(deleteTarget.item.id);
        setPosts((prev) => prev.filter((p) => p.id !== deleteTarget.item.id));
        showToast("success", isAr ? "تم حذف المقال" : "Article deleted");
      }
      setDeleteTarget(null);
    } catch (err) {
      showToast(
        "error",
        err instanceof Error
          ? err.message
          : isAr
            ? "تعذّر الحذف"
            : "Failed to delete",
      );
    } finally {
      setDeleting(false);
    }
  };

  const handleToggleStatus = async (post: Post) => {
    const newStatus = post.status === "published" ? "draft" : "published";
    try {
      const updated = await updatePost(post.id, {
        title_en: post.title_en,
        title_ar: post.title_ar,
        excerpt_en: post.excerpt_en || "",
        excerpt_ar: post.excerpt_ar || "",
        content_en: post.content_en,
        content_ar: post.content_ar,
        category_id: post.category?.id || 1,
        status: newStatus,
      });

      setPosts((prev) =>
        prev.map((p) =>
          p.id === post.id ? { ...p, ...updated, status: newStatus } : p,
        ),
      );

      showToast(
        "success",
        isAr
          ? newStatus === "published"
            ? "تم نشر المقال بنجاح"
            : "تم تحويل المقال إلى مسودة"
          : newStatus === "published"
            ? "Article published"
            : "Article moved to drafts",
      );
    } catch {
      showToast(
        "error",
        isAr ? "تعذّر تغيير حالة المقال" : "Failed to toggle article status",
      );
    }
  };

  const openCreateModal = () => {
    setEditingPost(null);
    setForm({
      ...EMPTY_FORM,
      category_id: categories[0]?.id || 1,
    });
    setActionError("");
    setModalOpen(true);
    setImageFile(null);
    setImagePreview(null);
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
      status: post.status || "published",
      category_id: post.category?.id || categories[0]?.id || 1,
    });
    setActionError("");
    setModalOpen(true);
    setImageFile(null);
    setImagePreview(getImageUrl(post.featured_image));
  };

  const openCreateCategory = () => {
    setEditingCategory(null);
    setCatForm({
      name_en: "",
      name_ar: "",
      slug: "",
      description_en: "",
      description_ar: "",
    });
    setCatError("");
    setCatModalOpen(true);
  };

  const openEditCategory = (cat: Category) => {
    setEditingCategory(cat);
    setCatForm({
      name_en: cat.name_en,
      name_ar: cat.name_ar,
      slug: cat.slug,
      description_en: cat.description_en || "",
      description_ar: cat.description_ar || "",
    });
    setCatError("");
    setCatModalOpen(true);
  };

  const handleSaveCategory = async (e: FormEvent) => {
    e.preventDefault();
    setCatError("");
    try {
      setCatSaving(true);
      if (editingCategory) {
        await updateCategory(editingCategory.id, catForm);
        showToast("success", isAr ? "تم تحديث التصنيف" : "Category updated");
      } else {
        await createCategory(catForm);
        showToast(
          "success",
          isAr ? "تم إضافة التصنيف بنجاح" : "Category created",
        );
      }
      setCatModalOpen(false);
      await loadCategories();
    } catch (err) {
      setCatError(
        err instanceof Error
          ? err.message
          : isAr
            ? "تعذّر حفظ التصنيف"
            : "Failed to save category",
      );
    } finally {
      setCatSaving(false);
    }
  };

  const handleSavePost = async (e: FormEvent) => {
    e.preventDefault();
    setActionError("");
    try {
      setSaving(true);
      const payload: PostPayload = {
        ...form,
        featured_image: imageFile,
      };
      if (editingPost) {
        await updatePost(editingPost.id, payload);
        showToast(
          "success",
          isAr ? "تم تحديث المقال بنجاح" : "Article updated successfully",
        );
      } else {
        await createPost(payload);
        showToast(
          "success",
          isAr ? "تم إنشاء المقال بنجاح" : "Article created successfully",
        );
      }
      setModalOpen(false);
      await loadPosts(currentPage);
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

  if (!authChecked) {
    return (
      <div className="min-h-screen bg-[#09090B] flex items-center justify-center text-zinc-400 text-sm">
        <Loader2 className="h-5 w-5 animate-spin me-2" />
        {isAr ? "جاري التحقق..." : "Checking session..."}
      </div>
    );
  }

  if (!token) {
    return (
      <AdminLogin
        isAr={isAr}
        darkMode={darkMode}
        toggleLang={toggleLang}
        toggleDarkMode={toggleDarkMode}
        email={email}
        password={password}
        loginLoading={loginLoading}
        loginError={loginError}
        onEmailChange={setEmail}
        onPasswordChange={setPassword}
        onSubmit={handleLogin}
      />
    );
  }

  return (
    <div
      className={`min-h-screen flex bg-[#F8FAFC] text-slate-900 dark:bg-[#09090B] dark:text-zinc-100 transition-colors ${
        isAr ? "font-(--font-cairo)" : "font-(--font-inter)"
      }`}
    >
      {/* Toast Notification */}
      {toast && (
        <div
          className={`fixed bottom-5 end-5 z-[100] flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium shadow-xl backdrop-blur-md transition ${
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

      <AdminSidebar
        isAr={isAr}
        sidebarOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        user={user}
        posts={posts}
        totalPosts={totalPosts}
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        onCreateCategory={openCreateCategory}
        onEditCategory={openEditCategory}
        onDeleteCategory={(cat) =>
          setDeleteTarget({ type: "category", item: cat })
        }
        onLogout={handleLogout}
      />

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

          <StatsCards
            isAr={isAr}
            totalCount={totalPosts || posts.length}
            publishedCount={publishedCount}
            draftCount={draftCount}
            activeCategoriesCount={activeCategoriesCount}
          />

          {/* Status Filter Pills */}
          <div className="flex w-fit items-center gap-1 rounded-lg border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#111114] p-1">
            {(["all", "published", "draft"] as const).map((status) => {
              const labels = {
                all: isAr ? "الكل" : "All",
                published: isAr ? "منشور" : "Published",
                draft: isAr ? "مسودة" : "Drafts",
              };
              const active = selectedStatus === status;
              return (
                <button
                  key={status}
                  type="button"
                  onClick={() => setSelectedStatus(status)}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium transition cursor-pointer ${
                    active
                      ? "bg-indigo-600 text-white shadow-sm"
                      : "text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-200"
                  }`}
                >
                  {labels[status]}
                </button>
              );
            })}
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
          <ArticlesTable
            isAr={isAr}
            posts={filteredPosts}
            loading={postsLoading}
            currentPage={currentPage}
            lastPage={lastPage}
            totalPosts={totalPosts}
            onToggleStatus={handleToggleStatus}
            onEdit={openEditModal}
            onDelete={(post) => setDeleteTarget({ type: "post", item: post })}
            onPageChange={setCurrentPage}
          />
        </main>
      </div>

      <PostModal
        open={modalOpen}
        isAr={isAr}
        editingPost={editingPost}
        form={form}
        categories={categories}
        categoriesLoading={categoriesLoading}
        saving={saving}
        actionError={actionError}
        imageFile={imageFile}
        imagePreview={imagePreview}
        onClose={() => setModalOpen(false)}
        onFormChange={setForm}
        onImageSelect={(file) => {
          setImageFile(file);
          if (file) {
            setImagePreview(URL.createObjectURL(file));
          }
        }}
        onRemoveImage={() => {
          setImageFile(null);
          setImagePreview(null);
        }}
        onSubmit={handleSavePost}
      />

      <CategoryModal
        open={catModalOpen}
        isAr={isAr}
        editingCategory={editingCategory}
        catForm={catForm}
        saving={catSaving}
        error={catError}
        onClose={() => setCatModalOpen(false)}
        onChange={setCatForm}
        onSubmit={handleSaveCategory}
      />

      <ConfirmDeleteModal
        open={deleteTarget !== null}
        loading={deleting}
        title={
          deleteTarget?.type === "category"
            ? isAr
              ? "تأكيد حذف التصنيف"
              : "Delete Category?"
            : isAr
              ? "تأكيد حذف المقال"
              : "Delete Article?"
        }
        description={
          deleteTarget?.type === "category"
            ? isAr
              ? `هل أنت متأكد من حذف "${deleteTarget.item.name_ar}"؟ لا يمكن التراجع عن هذا الإجراء.`
              : `Are you sure you want to delete "${deleteTarget.item.name_en}"? This action cannot be undone.`
            : deleteTarget?.type === "post"
              ? isAr
                ? `هل أنت متأكد من حذف "${deleteTarget.item.title_ar}"؟ لا يمكن التراجع عن هذا الإجراء.`
                : `Are you sure you want to delete "${deleteTarget.item.title_en}"? This action cannot be undone.`
              : ""
        }
        cancelLabel={isAr ? "إلغاء" : "Cancel"}
        confirmLabel={isAr ? "نعم، احذف" : "Yes, delete"}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
