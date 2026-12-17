"use client";

// Шапка: монограмма, якорные ссылки (скролл через Lenis), CTA.
// На мобиле — фуллскрин-меню со стаггером. Появляется после прелоадера.

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import Magnetic from "./Magnetic";
import { useSite } from "./site-context";
import { CONTACTS } from "@/config/contacts";
import { CASE_ORIGIN_KEY, CASE_RETURN_SCROLL_KEY } from "@/lib/case-navigation";

const LINKS = [
  { label: "Манифест", href: "#about" },
  { label: "Почему я", href: "#why" },
  { label: "Услуги", href: "#services" },
  { label: "Кейсы", href: "#portfolio" },
  { label: "Контакты", href: "#contacts" },
] as const;

const navVariants = {
  closed: { transition: { staggerChildren: 0.04, staggerDirection: -1 } },
  open: { transition: { staggerChildren: 0.07, delayChildren: 0.15 } },
};

const itemVariants = {
  closed: { opacity: 0, y: 40 },
  open: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const } },
};

export default function Navbar() {
  const { loaded, scrollTo, world } = useSite();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const isPaper = world === "paper";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (href: string) => {
    setMenuOpen(false);
    // "#top" — наверх текущей страницы. Остальные якоря: если раздел есть
    // на странице — локальный плавный скролл, иначе ведём на главную к его
    // секции (HashScrollOnLoad доскроллит после окончания прелоадера).
    if (href === "#top") {
      scrollTo(0);
      return;
    }
    if (document.getElementById(href.slice(1))) {
      scrollTo(href);
    } else {
      // Явный переход из кейса (например, «Манифест») важнее возврата
      // к прежней позиции примеров решений.
      sessionStorage.removeItem(CASE_ORIGIN_KEY);
      sessionStorage.removeItem(CASE_RETURN_SCROLL_KEY);
      router.push(`/${href}`);
    }
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
          scrolled || menuOpen
            ? isPaper
              ? "border-b border-black/10 bg-paper/85 backdrop-blur-md"
              : "border-b border-white/10 bg-ink/80 backdrop-blur-md"
            : ""
        } ${loaded ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"}`}
      >
        <div className="container-x flex h-16 items-center justify-between md:h-20">
          {/* Логотип: фигурная скобка из фавикона */}
          <button
            onClick={() => go("#top")}
            className={`flex items-center transition-colors duration-500 ${
              isPaper ? "text-inkwell" : "text-white"
            }`}
            aria-label="Наверх"
          >
            <svg
              aria-hidden
              viewBox="14 6 28 52"
              className="h-7 w-auto sm:h-8"
              fill="none"
              stroke="currentColor"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M36 9c-7.5 0-7.5 6.5-7.5 12.5 0 6-2.5 8.5-8.5 10.5 6 2 8.5 4.5 8.5 10.5 0 6 0 12.5 7.5 12.5" />
            </svg>
          </button>

          {/* Десктоп-меню */}
          <nav className="hidden items-center gap-8 lg:flex" aria-label="Основная навигация">
            {LINKS.map((l) => (
              <button
                key={l.href}
                onClick={() => go(l.href)}
                className={`font-mono text-[11px] tracking-[0.25em] transition-colors duration-500 ${
                  isPaper ? "text-inkwell/60 hover:text-inkwell" : "text-white/60 hover:text-white"
                }`}
              >
                {l.label.toUpperCase()}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {/* CTA (десктоп): на бумаге инвертируется, иначе белая пилюля тонет */}
            <Magnetic className="hidden md:inline-block" strength={0.3}>
              <button
                onClick={() => go("#contacts")}
                className={`btn-cta !px-5 !py-2.5 !text-[11px] ${isPaper ? "!bg-inkwell !text-white" : ""}`}
              >
                ЗАПУСТИТЬ ПРОЕКТ →
              </button>
            </Magnetic>

            {/* Бургер (мобильный) */}
            <button
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
              className="relative flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
            >
              <span
                className={`h-px w-6 transition-transform duration-300 ${
                  menuOpen ? "bg-white" : isPaper ? "bg-inkwell" : "bg-white"
                } ${menuOpen ? "translate-y-[3.5px] rotate-45" : ""}`}
              />
              <span
                className={`h-px w-6 transition-transform duration-300 ${
                  menuOpen ? "bg-white" : isPaper ? "bg-inkwell" : "bg-white"
                } ${menuOpen ? "-translate-y-[3.5px] -rotate-45" : ""}`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Мобильное фуллскрин-меню */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-30 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="absolute inset-0 bg-ink/95 backdrop-blur-sm" onClick={() => setMenuOpen(false)} />
            <motion.nav
              className="relative flex h-full flex-col justify-center px-8"
              variants={navVariants}
              initial="closed"
              animate="open"
              exit="closed"
              aria-label="Мобильная навигация"
            >
              {LINKS.map((l) => (
                <motion.button
                  key={l.href}
                  variants={itemVariants}
                  onClick={() => go(l.href)}
                  className="border-b border-white/10 py-4 text-left font-display text-3xl font-extrabold uppercase text-white/90"
                >
                  {l.label}
                </motion.button>
              ))}
              <motion.button
                variants={itemVariants}
                onClick={() => go("#contacts")}
                className="btn-cta mt-8 w-full justify-center !py-4"
              >
                ЗАПУСТИТЬ ПРОЕКТ <span aria-hidden>→</span>
              </motion.button>
              <motion.p variants={itemVariants} className="mt-7 font-mono text-[11px] tracking-[0.2em] text-white/40">
                {CONTACTS.telegram.handle} · {CONTACTS.phone.handle}
              </motion.p>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
