"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Post } from "@/lib/api";
import { getCategoryMeta, getImageUrl } from "@/lib/utils";

interface PostCardProps {
  post: Post;
  isAr: boolean;
  readingTime: string;
}

export function PostCard({ post, isAr, readingTime }: PostCardProps) {
  const DirectionalArrow = isAr ? ArrowLeft : ArrowRight;
  const meta = getCategoryMeta(post.category?.slug, post.category?.name_en);
  const title = isAr ? post.title_ar : post.title_en;
  const excerpt = isAr ? post.excerpt_ar : post.excerpt_en;
  const imageUrl = getImageUrl(post.featured_image);

  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-2xl border border-slate-200 dark:border-[#27272A] bg-white dark:bg-[#111114] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl ${meta.borderHover}`}
    >
      {/* Banner / Image */}
      {imageUrl ? (
        <div className="relative aspect-16/9 w-full overflow-hidden border-b border-[#27272A] bg-[#0B0A16]">
          <img
            src={imageUrl}
            alt={title || "Article banner"}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      ) : (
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
      )}

      {/* Body */}
      <div className="flex flex-1 flex-col justify-between p-5 text-start">
        <div>
          <div className="flex items-center gap-2 text-xs mb-2.5">
            {post.category && (
              <span className={`font-semibold ${meta.badgeText}`}>
                {isAr ? post.category.name_ar : post.category.name_en}
              </span>
            )}
            <span className="text-zinc-600">•</span>
            <span className="text-zinc-400">{readingTime}</span>
          </div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white line-clamp-2 leading-snug group-hover:text-indigo-400 transition">
            {title}
          </h3>
          <p className="mt-2 text-sm text-slate-600 dark:text-zinc-400 line-clamp-2">
            {excerpt}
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
}
