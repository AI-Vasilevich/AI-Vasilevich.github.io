// Обёртка группы проектов: навигация + футер как на главной,
// страницы кейсов живут в общем стиле сайта.
// ВАЖНО: всё — и Navbar, и контент — внутри SiteProvider, т.к. Navbar
// тоже вызывает useSite() (скролл через Lenis, прелоадер).

import type { Metadata } from "next";
import { SITE } from "@/config/site";
import "./../globals.css";
import Navbar from "@/components/Navbar";
import FooterSection from "@/components/FooterSection";
import Cursor from "@/components/Cursor";
import AutoLoaded from "@/components/AutoLoaded";
import { SiteProvider } from "@/components/site-context";

export const metadata: Metadata = {
  title: `Кейсы · ${SITE.metaTitle}`,
  description: SITE.metaDescription,
  openGraph: {
    title: `Кейсы · ${SITE.metaTitle}`,
    description: SITE.metaDescription,
    type: "website",
    locale: "ru_RU",
  },
};

export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru">
      <body className="bg-ink font-body text-[#f4f1ea]">
        {/* Шрифты с кириллицей */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Unbounded:wght@300;400;600;800;900&family=Manrope:wght@400;500;700;800&family=JetBrains+Mono:wght@400;500;700&display=swap"
        />
        <SiteProvider>
          {/* Прелоадера на кейсах нет — снимаем блок скролла сразу и включаем курсор */}
          <AutoLoaded />
          <Cursor />
          <Navbar />
          <main>{children}</main>
          <FooterSection />
        </SiteProvider>
      </body>
    </html>
  );
}
