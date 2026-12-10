// Обёртка группы проектов: навигация + футер как на главной,
// страницы кейсов живут в общем стиле сайта.
// ВАЖНО: всё — и Navbar, и контент — внутри SiteProvider, т.к. Navbar
// тоже вызывает useSite() (скролл через Lenis, прелоадер).
// <html>/<body> здесь рендерить нельзя — они уже есть в корневом layout,
// иначе React получает вложенные html/body и падает в hydration mismatch.

import type { Metadata } from "next";
import { SITE } from "@/config/site";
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
    <SiteProvider>
      {/* Прелоадера на кейсах нет — снимаем блок скролла сразу и включаем курсор */}
      <AutoLoaded />
      <Cursor />
      <Navbar />
      <main>{children}</main>
      <FooterSection />
    </SiteProvider>
  );
}
