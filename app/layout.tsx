import type { Metadata, Viewport } from "next";
import { SITE } from "@/config/site";
import "./globals.css";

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
    <html lang="ru">
      {/* Фон красит html (globals.css) + подложка WorldBackground —
          body прозрачен, иначе накроет «бумажный» слой (z-index: -1) */}
      <body className="font-body text-[#f4f1ea]">
        {/* Шрифты с кириллицей (React 19 поднимет их в <head>) */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Unbounded:wght@300;400;600;800;900&family=Manrope:wght@400;500;700;800&family=JetBrains+Mono:wght@400;500;700&display=swap"
        />
        {children}
      </body>
    </html>
  );
}
