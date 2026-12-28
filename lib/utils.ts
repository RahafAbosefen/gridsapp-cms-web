export const API_BASE = (
  process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000/api"
).replace(/\/api\/?$/, "");

export function getImageUrl(path?: string | null): string | null {
  if (!path) return null;
  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }
  return `${API_BASE}${path.startsWith("/") ? "" : "/"}${path}`;
}

export type CardKind =
  | "frontend"
  | "devops"
  | "architecture"
  | "security"
  | "backend";

export function getCategoryMeta(
  slug = "",
  name = "",
): {
  dot: string;
  badgeText: string;
  badge: string;
  glow: string;
  kind: CardKind;
  borderHover: string;
  accentText: string;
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
      badge: "border-sky-500/30 bg-sky-500/10 text-sky-400",
      glow: "from-sky-500/20 via-indigo-500/10 to-transparent",
      kind: "frontend",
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
      dot: "bg-emerald-400",
      badgeText: "text-emerald-400",
      badge: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
      glow: "from-emerald-500/20 via-teal-500/10 to-transparent",
      kind: "devops",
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
      dot: "bg-amber-400",
      badgeText: "text-amber-400",
      badge: "border-amber-500/30 bg-amber-500/10 text-amber-400",
      glow: "from-amber-500/20 via-orange-500/10 to-transparent",
      kind: "architecture",
      borderHover: "hover:border-amber-500/40",
      accentText: "text-amber-400",
    };
  }
  if (key.includes("sec") || key.includes("auth") || key.includes("sanctum")) {
    return {
      dot: "bg-rose-400",
      badgeText: "text-rose-400",
      badge: "border-rose-500/30 bg-rose-500/10 text-rose-400",
      glow: "from-rose-500/20 via-purple-500/10 to-transparent",
      kind: "security",
      borderHover: "hover:border-rose-500/40",
      accentText: "text-rose-400",
    };
  }
  return {
    dot: "bg-indigo-400",
    badgeText: "text-indigo-400",
    badge: "border-indigo-500/30 bg-indigo-500/10 text-indigo-400",
    glow: "from-indigo-500/25 via-violet-500/10 to-transparent",
    kind: "backend",
    borderHover: "hover:border-indigo-500/40",
    accentText: "text-indigo-400",
  };
}
