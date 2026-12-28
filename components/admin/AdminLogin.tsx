"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  Globe,
  Loader2,
  Lock,
  Mail,
  Moon,
  ShieldCheck,
  Sparkles,
  Sun,
  Zap,
  Layers,
} from "lucide-react";

interface AdminLoginProps {
  isAr: boolean;
  darkMode: boolean;
  toggleLang: () => void;
  toggleDarkMode: () => void;
  email: string;
  password: string;
  loginLoading: boolean;
  loginError: string;
  onEmailChange: (value: string) => void;
  onPasswordChange: (value: string) => void;
  onSubmit: (e: FormEvent) => void;
}

export function AdminLogin({
  isAr,
  darkMode,
  toggleLang,
  toggleDarkMode,
  email,
  password,
  loginLoading,
  loginError,
  onEmailChange,
  onPasswordChange,
  onSubmit,
}: AdminLoginProps) {
  const [showPassword, setShowPassword] = useState(false);
  const BackArrow = isAr ? ArrowRight : ArrowLeft;
  const SubmitArrow = isAr ? ArrowLeft : ArrowRight;

  return (
    <div
      className={`min-h-screen w-full flex flex-col bg-[#F8FAFC] text-slate-900 dark:bg-[#09090B] dark:text-zinc-100 transition-colors relative overflow-x-hidden ${
        isAr ? "font-(--font-cairo)" : "font-(--font-inter)"
      }`}
    >
      {/* Ambient Background Glows */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-32 start-1/4 h-96 w-96 rounded-full bg-indigo-500/20 blur-[120px] animate-pulse" />
        <div className="absolute bottom-0 end-1/4 h-96 w-96 rounded-full bg-sky-500/15 blur-[120px]" />
        <div className="absolute top-1/2 start-1/2 -translate-x-1/2 -translate-y-1/2 h-80 w-80 rounded-full bg-violet-500/10 blur-[100px]" />
      </div>

      {/* Top Bar */}
      <header className="relative z-20 mx-auto flex w-full max-w-7xl items-center justify-between px-4 sm:px-8 h-16 shrink-0">
        <Link
          href="/"
          className="group inline-flex items-center gap-2 rounded-full border border-slate-200/80 dark:border-zinc-800/80 bg-white/70 dark:bg-zinc-900/60 px-3.5 py-1.5 text-sm font-medium text-slate-600 dark:text-zinc-300 backdrop-blur-md hover:border-indigo-500/40 hover:text-indigo-600 dark:hover:text-white transition"
        >
          <BackArrow className="h-4 w-4 transition-transform group-hover:-translate-x-0.5 rtl:group-hover:translate-x-0.5" />
          <span>{isAr ? "العودة لـ ProgDev" : "Back to ProgDev"}</span>
        </Link>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLang}
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-slate-200/80 dark:border-zinc-800/80 bg-white/70 dark:bg-zinc-900/60 px-3.5 text-xs sm:text-sm font-semibold backdrop-blur-md hover:border-indigo-500/40 transition cursor-pointer"
          >
            <Globe className="h-3.5 w-3.5 text-indigo-500" />
            {isAr ? "EN" : "العربية"}
          </button>
          <button
            type="button"
            onClick={toggleDarkMode}
            aria-label="Toggle theme"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200/80 dark:border-zinc-800/80 bg-white/70 dark:bg-zinc-900/60 backdrop-blur-md hover:border-indigo-500/40 transition cursor-pointer"
          >
            {darkMode ? (
              <Sun className="h-4 w-4 text-amber-400" />
            ) : (
              <Moon className="h-4 w-4 text-indigo-600" />
            )}
          </button>
        </div>
      </header>

      {/* Main Split Container */}
      <main className="relative z-10 flex w-full flex-1 items-center justify-center px-4 sm:px-8 py-8">
        <div className="grid w-full max-w-5xl min-w-0 grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-3xl border border-slate-200/80 dark:border-[#27272A] bg-white/80 dark:bg-[#111114]/80 shadow-2xl backdrop-blur-2xl">
          {/* Left Side: Visual Showcase Panel */}
          <div className="relative hidden lg:flex lg:col-span-6 min-w-0 flex-col justify-between overflow-hidden bg-[#080911] p-10 text-white border-e border-slate-200/20 dark:border-[#27272A]">
            <div
              className="pointer-events-none absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(148,163,184,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.22) 1px, transparent 1px)",
                backgroundSize: "30px 30px",
              }}
            />
            <div className="pointer-events-none absolute -top-24 -start-24 h-72 w-72 rounded-full bg-indigo-600/35 blur-[90px]" />
            <div className="pointer-events-none absolute -bottom-24 -end-24 h-72 w-72 rounded-full bg-sky-500/25 blur-[90px]" />

            {/* Brand Header */}
            <div className="relative z-10 flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 via-indigo-600 to-violet-600 font-black text-lg text-white shadow-lg shadow-indigo-500/30">
                P
              </div>
              <div>
                <p className="text-lg font-extrabold tracking-tight leading-none">
                  ProgDev
                </p>
                <p className="text-xs text-zinc-400 mt-1">
                  {isAr ? "منصة المقالات التقنية" : "Tech & Dev Knowledge Hub"}
                </p>
              </div>
            </div>

            {/* Hero Copy & Floating Cards */}
            <div className="relative z-10 space-y-6 my-auto py-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-300">
                <Sparkles className="h-3.5 w-3.5" />
                <span>{isAr ? "لوحة تحكم احترافية" : "Command Center"}</span>
              </div>

              <h2 className="text-3xl font-extrabold leading-tight tracking-tight">
                {isAr
                  ? "أدِر محتواك التقني بكل أناقة وسرعة."
                  : "Curate & scale your tech content effortlessly."}
              </h2>

              <p className="text-sm text-zinc-400 leading-relaxed max-w-sm">
                {isAr
                  ? "نشر فوري، مزامنة ثنائية اللغة (عربي / إنجليزي)، وتحكم كامل بالتصنيفات والمقالات في مكان واحد."
                  : "Publish instantly with full bilingual sync, smart categories, and secure Laravel Sanctum authentication."}
              </p>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="rounded-xl border border-white/10 bg-white/5 p-3.5 backdrop-blur-md">
                  <Zap className="h-4 w-4 text-amber-400 mb-2" />
                  <p className="text-xs font-bold text-white">
                    {isAr ? "نشر فوري" : "Instant Publish"}
                  </p>
                  <p className="text-[11px] text-zinc-400 mt-0.5">
                    {isAr ? "مزامنة مباشرة" : "Real-time API sync"}
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-white/5 p-3.5 backdrop-blur-md">
                  <Layers className="h-4 w-4 text-sky-400 mb-2" />
                  <p className="text-xs font-bold text-white">
                    {isAr ? "ثنائي اللغة" : "Bilingual CMS"}
                  </p>
                  <p className="text-[11px] text-zinc-400 mt-0.5">
                    AR / EN Ready
                  </p>
                </div>
              </div>
            </div>

            {/* Footer Status */}
            <div className="relative z-10 flex items-center justify-between text-xs text-zinc-400 border-t border-white/10 pt-5">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>
                  {isAr ? "الخادم يعمل بكفاءة" : "Laravel API Operational"}
                </span>
              </div>
              <span className="font-mono text-[11px] text-zinc-500">
                Sanctum Auth
              </span>
            </div>
          </div>

          {/* Right Side: Login Form */}
          <div className="lg:col-span-6 min-w-0 flex flex-col justify-center p-8 sm:p-12">
            <div className="w-full max-w-sm mx-auto space-y-7">
              <div className="space-y-2 text-start">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-lg shadow-indigo-500/25 mb-2">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                  {isAr ? "تسجيل الدخول" : "Welcome Back"}
                </h1>
                <p className="text-sm text-slate-500 dark:text-zinc-400">
                  {isAr
                    ? "أدخل بيانات المسؤول للوصول إلى لوحة التحكم"
                    : "Enter your admin credentials to access the console"}
                </p>
              </div>

              {loginError && (
                <div className="flex items-center gap-2.5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-600 dark:text-rose-400">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{loginError}</span>
                </div>
              )}

              <form onSubmit={onSubmit} className="space-y-5">
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-slate-700 dark:text-zinc-300">
                    {isAr ? "البريد الإلكتروني" : "Email Address"}
                  </label>
                  <div className="relative group">
                    <Mail className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => onEmailChange(e.target.value)}
                      placeholder="admin@progdev.dev"
                      className="w-full rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-50/80 dark:bg-zinc-900/70 ps-10 pe-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/15 transition"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-slate-700 dark:text-zinc-300">
                    {isAr ? "كلمة المرور" : "Password"}
                  </label>
                  <div className="relative group">
                    <Lock className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                    <input
                      type={showPassword ? "text" : "password"}
                      required
                      value={password}
                      onChange={(e) => onPasswordChange(e.target.value)}
                      placeholder="••••••••"
                      className="w-full rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-50/80 dark:bg-zinc-900/70 ps-10 pe-11 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/15 transition"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                      className="absolute end-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-slate-400 hover:text-indigo-500 transition cursor-pointer"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loginLoading}
                  className="group w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-600 bg-[length:200%_auto] hover:bg-right disabled:opacity-60 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 transition-all duration-300 cursor-pointer"
                >
                  {loginLoading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : null}
                  <span>
                    {isAr ? "دخول للوحة التحكم" : "Sign In to Console"}
                  </span>
                  {!loginLoading && (
                    <SubmitArrow className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
                  )}
                </button>
              </form>

              <p className="text-center text-xs text-slate-400 dark:text-zinc-500">
                {isAr
                  ? "محمي بواسطة تشفير Laravel Sanctum"
                  : "Protected by Laravel Sanctum Token Auth"}
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
