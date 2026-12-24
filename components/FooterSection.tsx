"use client";

// 09 / ФУТЕР — гигантский призыв, магнитная кнопка, контакт-пилюли.
// Реальные контакты редактируются в config/contacts.ts (одном месте).

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { gsap } from "@/lib/gsap";
import Magnetic from "./Magnetic";
import { SITE } from "@/config/site";
import { CONTACTS, PRIMARY_CTA } from "@/config/contacts";

const CONTACT_ROWS = [
  { label: "Telegram", handle: CONTACTS.telegram.handle, url: CONTACTS.telegram.url },
  { label: "MAX", handle: CONTACTS.max.handle, url: CONTACTS.max.url },
  { label: "Телефон", handle: CONTACTS.phone.handle, url: CONTACTS.phone.url },
];

export default function FooterSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [year] = useState(() => new Date().getFullYear());

  // Выезд гигантского заголовка построчно
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".footer-line",
        { yPercent: 115 },
        {
          yPercent: 0,
          duration: 1.1,
          ease: "power4.out",
          stagger: 0.12,
          scrollTrigger: { trigger: ".footer-title-block", start: "top 82%" },
        }
      );
      gsap.fromTo(
        "[data-footer-fade]",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: { trigger: section, start: "top 70%" },
        }
      );
    }, section);
    return () => ctx.revert();
  }, []);

  return (
    <footer ref={sectionRef} id="contacts" className="relative scroll-mt-24 overflow-hidden border-t border-white/10">
      {/* Свечение горизонта */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-1/2 opacity-70"
        style={{ backgroundImage: "radial-gradient(70% 100% at 50% 115%, rgba(200,204,212,0.1) 0%, transparent 60%)" }}
      />

      <div className="container-x relative pb-14 pt-28 md:pt-40">
        <p data-footer-fade className="section-label mb-10 text-center">
          09 / КОНТАКТЫ
        </p>

        {/* Заголовок */}
        <div className="footer-title-block text-center">
          <h2 className="font-display font-black uppercase leading-[0.95]">
            <span className="block overflow-hidden">
              <span className="footer-line block text-[clamp(2.6rem,10vw,8.5rem)] text-white">ДАВАЙ</span>
            </span>
            <span className="block overflow-hidden">
              <span className="footer-line text-gradient-chrome block text-[clamp(2.6rem,10vw,8.5rem)]">СДЕЛАЕМ</span>
            </span>
          </h2>
          <motion.p
            data-footer-fade
            className="mx-auto mt-8 max-w-md font-mono text-[11px] leading-relaxed tracking-[0.2em] text-white/40"
          >
            ЕСТЬ ИДЕЯ? ОПИШИ В ДВУХ СЛОВАХ — ОТВЕЧУ В ТЕЧЕНИЕ ДНЯ.
            <br />
            <span className="text-chrome/75">{SITE.utp.toUpperCase()}</span>
          </motion.p>
        </div>

        {/* Главная магнитная кнопка */}
        <motion.div data-footer-fade className="mt-12 flex justify-center">
          <Magnetic strength={0.28}>
            <a href={PRIMARY_CTA.url} target="_blank" rel="noreferrer" className="btn-cta !px-10 !py-5 !text-sm md:!px-14">
              {PRIMARY_CTA.label} <span aria-hidden>↗</span>
            </a>
          </Magnetic>
        </motion.div>

        {/* Контакты — плейсхолдеры (config/contacts.ts) */}
        <div data-footer-fade className="mt-16 flex flex-wrap items-center justify-center gap-4">
          {CONTACT_ROWS.map((c) => (
            <Magnetic key={c.label} strength={0.22}>
              <a
                href={c.url}
                target={c.url.startsWith("tel:") ? undefined : "_blank"}
                rel="noreferrer"
                className="contact-pill"
              >
                <span className="text-white/35">{c.label}:</span>
                <span className="font-bold text-white transition-colors">{c.handle}</span>
              </a>
            </Magnetic>
          ))}
        </div>

        <motion.p data-footer-fade className="mt-8 text-center font-mono text-[10px] tracking-[0.25em] text-white/25">
          ⌁ ПИШИТЕ НАПРЯМУЮ — ОТВЕЧАЮ ЛИЧНО, БЕЗ МЕНЕДЖЕРОВ И БОТОВ
        </motion.p>
      </div>

      {/* Нижняя строка */}
      <div className="relative border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-3 pb-24 pt-6 font-mono text-[10px] tracking-[0.2em] text-white/35 sm:flex-row sm:pb-6">
          <span>
            © {year} {SITE.name.toUpperCase()} · ВАЙБКОДИНГ
          </span>
          <span className="text-chrome/60">{SITE.footerTagline.toUpperCase()}</span>
          <span>NEXT.JS × GSAP × LENIS</span>
        </div>
      </div>
    </footer>
  );
}
