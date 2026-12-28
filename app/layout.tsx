import type { Metadata } from "next";
import { Cairo, Inter } from "next/font/google";
import { AppPreferencesProvider } from "@/components/AppPreferencesProvider";
import "./globals.css";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-cairo",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "ProgDev | Engineering Knowledge & Developer Hub",
  description:
    "منصة ProgDev — شروحات ومقالات تقنية في تطوير الويب وهندسة البرمجيات، مبنية بـ Laravel 11 و Next.js 16.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cairo.variable} ${inter.variable}`}>
      <body className="font-sans antialiased bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-200">
        <AppPreferencesProvider>{children}</AppPreferencesProvider>
      </body>
    </html>
  );
}
