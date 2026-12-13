import type { Metadata, Viewport } from "next";
import { Unbounded, Manrope, JetBrains_Mono } from "next/font/google";
import { SITE } from "@/config/site";
import "./globals.css";

// Variable-шрифты self-hosted через next/font: без blocking-запроса к
// fonts.googleapis.com и с автоматическими fallback-метриками.
const display = Unbounded({
  variable: "--font-unbounded",
  subsets: ["cyrillic", "latin"],
  display: "swap",
});

const body = Manrope({
  variable: "--font-manrope",
  subsets: ["cyrillic", "latin"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["cyrillic", "latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: SITE.metaTitle,
  description: SITE.metaDescription,
  creator: SITE.name,
  openGraph: {
    title: SITE.metaTitle,
    description: SITE.metaDescription,
    type: "website",
    locale: "ru_RU",
  },
};

export const viewport: Viewport = {
  themeColor: "#050505",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      {/* Фон красит html (globals.css) + подложка WorldBackground —
          body прозрачен, иначе накроет «бумажный» слой (z-index: -1) */}
      <body className="font-body text-[#f4f1ea]">{children}</body>
    </html>
  );
}
