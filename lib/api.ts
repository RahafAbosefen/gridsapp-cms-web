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

export async function getPosts(): Promise<Post[]> {
  const res = await fetch(`${API_URL}/posts?status=published`, {
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Failed to fetch posts");
  const data = await res.json();
  return data.data ?? data; // Handles Laravel paginated response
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

export async function createPost(payload: PostPayload) {
  const token = getToken();
  const res = await fetch(`${API_URL}/posts`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Failed to create post");
  return data;
}

export async function updatePost(id: number, payload: PostPayload) {
  const token = getToken();
  const res = await fetch(`${API_URL}/posts/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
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
