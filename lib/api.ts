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
  return res.json();
}

export async function getPosts(): Promise<Post[]> {
  const res = await fetch(`${API_URL}/posts?status=published`, {
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Failed to fetch posts");
  const data = await res.json();
  return data.data ?? data; // Handles Laravel paginated response
}
