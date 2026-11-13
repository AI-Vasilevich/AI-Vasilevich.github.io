"use client";

// Сайт-портфолио Даниила Тимшина. Все секции — client-компоненты
// (GSAP / Framer Motion / Lenis), но страница рендерится в SSR-потоке.

import { SiteProvider } from "@/components/site-context";
import Preloader from "@/components/Preloader";
import Cursor from "@/components/Cursor";
import HashScrollOnLoad from "@/components/HashScrollOnLoad";
import WorldBackground from "@/components/WorldBackground";
import AmbientGlow from "@/components/AmbientGlow";
import InkField from "@/components/InkField";
import NoiseOverlay from "@/components/NoiseOverlay";
import ConsoleEasterEgg from "@/components/ConsoleEasterEgg";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import ManifestSection from "@/components/ManifestSection";
import ComparisonSection from "@/components/ComparisonSection";
import ServicesSection from "@/components/ServicesSection";
import PortfolioSection from "@/components/PortfolioSection";
import ProcessSection from "@/components/ProcessSection";
import AdvantagesSection from "@/components/AdvantagesSection";
import ReviewsSection from "@/components/ReviewsSection";
import FaqSection from "@/components/FaqSection";
import FooterSection from "@/components/FooterSection";
import BackToTop from "@/components/BackToTop";
import { SERVICES } from "@/data/services";
import { TECHS } from "@/data/tech";

export default function Home() {
  return (
    <SiteProvider>
      <Preloader />
      <Cursor />
      <HashScrollOnLoad />
      <WorldBackground />
      <InkField />
      <AmbientGlow />
      <NoiseOverlay />
      <ConsoleEasterEgg />
      <Navbar />

      <main>
        <Hero />

        {/* Бегущая строка: что делаю */}
        <Marquee
          items={SERVICES.map((s) => s.title)}
          className="border-y border-white/10 py-5"
          accent
        />

        <ManifestSection />        {/* 01 МАНИФЕСТ — о себе + счётчики + фото */}
        <ComparisonSection />      {/* 02 ПОЧЕМУ Я — «не просто ИИ» */}
        <ServicesSection />        {/* 03 УСЛУГИ — 5 карточек + модалка */}
        <PortfolioSection />       {/* 04 КЕЙСЫ — 18 карточек по услугам */}
        <ProcessSection />         {/* 05 ПРОЦЕСС — 4 шага */}
        <AdvantagesSection />      {/* 06 ЧТО ТЫ ПОЛУЧАЕШЬ */}
        <ReviewsSection />         {/* 07 ОТЗЫВЫ */}
        <FaqSection />             {/* 08 ВОПРОСЫ */}

        {/* Бегущая строка: технологии */}
        <Marquee items={TECHS} reverse quiet className="py-4" />
      </main>

      <FooterSection />
      <BackToTop />
    </SiteProvider>
  );
}
