export interface Category {
  id: number;
  name_en: string;
  name_ar: string;
  slug: string;
  description_en: string | null;
  description_ar: string | null;
  posts_count?: number;
}

export interface Post {
  id: number;
  title_en: string;
  title_ar: string;
  slug: string;
  excerpt_en: string | null;
  excerpt_ar: string | null;
  content_en: string;
  content_ar: string;
  status: "draft" | "published";
  published_at: string | null;
  featured_image?: string | null;
  category?: {
    id: number;
    name_en: string;
    name_ar: string;
    slug: string;
  };
  created_at?: string;
  user?: {
    id: number;
    name: string;
  };
}

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000/api";

export async function getCategories(): Promise<Category[]> {
  const res = await fetch(`${API_URL}/categories`, { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch categories");
  const data = await res.json();
  return data.data ?? data;
}

export async function getPosts(
  status?: "all" | "published" | "draft",
): Promise<Post[]> {
  const query = status && status !== "all" ? `?status=${status}` : "";
  const res = await fetch(`${API_URL}/posts${query}`, {
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Failed to fetch posts");
  const data = await res.json();
  return data.data ?? data;
}

export interface AdminUser {
  id: number;
  name: string;
  email: string;
}

export interface PostPayload {
  title_en: string;
  title_ar: string;
  excerpt_en?: string;
  excerpt_ar?: string;
  content_en: string;
  content_ar: string;
  category_id: number;
  featured_image?: File | null;
  status?: "draft" | "published";
}

const getToken = () =>
  typeof window !== "undefined" ? localStorage.getItem("admin_token") : null;

export async function loginAdmin(email: string, password: string) {
  const res = await fetch(`${API_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ email, password }),
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || "Login failed");
  }
  return data as { token: string; user: AdminUser };
}

export async function logoutAdmin() {
  const token = getToken();
  if (!token) return;
  await fetch(`${API_URL}/logout`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/json",
    },
  });
}

function buildPostFormData(payload: PostPayload, method?: "PUT") {
  const fd = new FormData();
  if (method) fd.append("_method", method);

  fd.append("title_en", payload.title_en);
  fd.append("title_ar", payload.title_ar);
  fd.append("excerpt_en", payload.excerpt_en ?? "");
  fd.append("excerpt_ar", payload.excerpt_ar ?? "");
  fd.append("content_en", payload.content_en);
  fd.append("content_ar", payload.content_ar);
  fd.append("category_id", String(payload.category_id));
  if (payload.status) fd.append("status", payload.status);
  if (payload.featured_image instanceof File) {
    fd.append("featured_image", payload.featured_image);
  }
  return fd;
}

export async function createPost(payload: PostPayload) {
  const token = getToken();
  const res = await fetch(`${API_URL}/posts`, {
    method: "POST",
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: buildPostFormData(payload),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Failed to create post");
  return data;
}

export async function updatePost(id: number, payload: PostPayload) {
  const token = getToken();
  const res = await fetch(`${API_URL}/posts/${id}`, {
    method: "POST", // مع _method=PUT عشان Laravel يقرأ الملف
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: buildPostFormData(payload, "PUT"),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Failed to update post");
  return data;
}

export async function deletePost(id: number) {
  const token = getToken();
  const res = await fetch(`${API_URL}/posts/${id}`, {
    method: "DELETE",
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
  });
  if (!res.ok) throw new Error("Failed to delete post");
}

export interface PaginatedResponse<T> {
  data: T[];
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
  from: number | null;
  to: number | null;
}

export async function getPostsPaginated(params?: {
  page?: number;
  status?: "all" | "published" | "draft";
}): Promise<PaginatedResponse<Post>> {
  const query = new URLSearchParams();
  if (params?.page && params.page > 1) {
    query.set("page", String(params.page));
  }
  if (params?.status && params.status !== "all") {
    query.set("status", params.status);
  }
  const qs = query.toString();
  const res = await fetch(`${API_URL}/posts${qs ? `?${qs}` : ""}`, {
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Failed to fetch posts");
  return res.json();
}

export interface CategoryPayload {
  name_en: string;
  name_ar: string;
  slug?: string;
  description_en?: string;
  description_ar?: string;
}

export async function createCategory(
  payload: CategoryPayload,
): Promise<Category> {
  const token = getToken();
  const res = await fetch(`${API_URL}/categories`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Failed to create category");
  return data;
}

export async function updateCategory(
  id: number,
  payload: CategoryPayload,
): Promise<Category> {
  const token = getToken();
  const res = await fetch(`${API_URL}/categories/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Failed to update category");
  return data;
}

export async function deleteCategory(id: number): Promise<void> {
  const token = getToken();
  const res = await fetch(`${API_URL}/categories/${id}`, {
    method: "DELETE",
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.message || "Failed to delete category");
  }
}
