"use client";

// 01 / МАНИФЕСТ — бумажный мир (#f4f1ea): построчный reveal текста при
// скролле, реальный портрет (тёмный «остров» внутри светлого мира),
// счётчики фактов чернилами.
//
// Адаптив: при ≥1280px (xl) левая колонка ~808px вмещает все авторские
// строки — держим построчные маски. На более узких экранах строки
// ломались бы посреди фразы, поэтому там абзац течёт естественно
// (text-wrap: pretty), а GSAP анимирует абзацы целиком.

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "@/lib/gsap";
import { MANIFEST } from "@/data/manifest";
import Counter from "./Counter";
import PaperSheen from "./PaperSheen";
import { SECTIONS } from "@/config/site";
import { assetPath } from "@/lib/base-path";

type FlowSegment = { text: string; highlight: boolean };

// Собираем абзацы для свободного потока: склеиваем авторские строки
// пробелами и оборачиваем ключевые фразы в <strong> (без ручных переносов).
const FLOW_PARAGRAPHS: FlowSegment[][] = MANIFEST.paragraphs.map((lines) => {
  const text = lines.join(" ");
  const segments: FlowSegment[] = [];
  let cursor = 0;
  while (cursor < text.length) {
    let nextIdx = -1;
    let nextPhrase = "";
    for (const phrase of MANIFEST.highlight) {
      const idx = text.indexOf(phrase, cursor);
      if (idx !== -1 && (nextIdx === -1 || idx < nextIdx)) {
        nextIdx = idx;
        nextPhrase = phrase;
      }
    }
    if (nextIdx === -1) {
      segments.push({ text: text.slice(cursor), highlight: false });
      break;
    }
    if (nextIdx > cursor) {
      segments.push({ text: text.slice(cursor, nextIdx), highlight: false });
    }
    segments.push({ text: nextPhrase, highlight: true });
    cursor = nextIdx + nextPhrase.length;
  }
  return segments;
});

export default function ManifestSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const label = SECTIONS.about.label;

  // Reveal: ≥1280px — построчные маски; <1280px — абзацы целиком.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1280px)", () => {
      gsap.fromTo(
        ".manifest-line",
        { yPercent: 110, opacity: 0.2 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.08,
          scrollTrigger: { trigger: ".manifest-block", start: "top 75%" },
        }
      );
    });
    mm.add("(max-width: 1279px)", () => {
      gsap.fromTo(
        ".manifest-p",
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.12,
          scrollTrigger: { trigger: ".manifest-block", start: "top 78%" },
        }
      );
    });
    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      data-world="paper"
      className="world-paper relative isolate scroll-mt-24 py-28 md:py-40"
    >
      <PaperSheen drift={0} />
      <div className="container-x grid gap-16 lg:grid-cols-[1fr_360px] lg:gap-12">
        {/* Манифест */}
        <div className="manifest-block">
          <p className="section-label mb-10">
            01 / {label}
          </p>

          {/* Поток абзацев: <1280px — свободные переносы без ручных строк */}
          <div className="manifest-flow">
            {FLOW_PARAGRAPHS.map((segments, pi) => (
              <p key={pi} className="manifest-p">
                {segments.map((seg, si) =>
                  seg.highlight ? (
                    <strong key={si}>{seg.text}</strong>
                  ) : (
                    <span key={si}>{seg.text}</span>
                  )
                )}
              </p>
            ))}
          </div>

          {/* Построчные маски: ≥1280px — колонка вмещает авторские строки */}
          <div className="manifest-lines">
            {MANIFEST.paragraphs.map((paragraph, gi) => (
              <p key={gi} className="space-y-0">
                {paragraph.map((line, li) => (
                  <span key={li} className="block overflow-hidden pb-0.5">
                    <span
                      className={`manifest-line block ${
                        MANIFEST.highlight.includes(line) ? "text-inkwell font-black" : ""
                      }`}
                    >
                      {line}
                    </span>
                  </span>
                ))}
              </p>
            ))}
          </div>

          {/* Факты / счётчики */}
          <div className="mt-16 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-black/10 pt-12 md:mt-20 md:grid-cols-4">
            {MANIFEST.facts.map((f) => (
              <Counter key={f.label} value={f.value} suffix={f.suffix} label={f.label} />
            ))}
          </div>
        </div>

        {/* Портрет */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-white/15 shadow-[0_30px_80px_-32px_rgba(20,20,20,0.55)]"
          >
            {/* Фото: портрет вписан в карточку, сканлайны поверх для киношности */}
            <img
              src={assetPath("/ava-800.jpg")}
              alt="Даниил Тимшин — портрет со спины в чёрном худи с принтом «Большая волна у Канагавы»"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
            {/* Сканлайны — киношная сетка */}
            <div
              aria-hidden
              className="absolute inset-0 opacity-[0.13]"
              style={{
                backgroundImage: "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px)",
                backgroundSize: "100% 7px",
              }}
            />
            {/* Уголки-риски: «карта», а не просто карточка */}
            <span aria-hidden className="absolute left-3 top-3 h-4 w-4 border-l border-t border-white/35" />
            <span aria-hidden className="absolute right-3 top-3 h-4 w-4 border-r border-t border-white/35" />
            <span aria-hidden className="absolute bottom-3 left-3 h-4 w-4 border-b border-l border-white/35" />
            <span aria-hidden className="absolute bottom-3 right-3 h-4 w-4 border-b border-r border-white/35" />
          </motion.div>

          {/* Бейдж под фото */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="mt-4 text-center font-mono text-[10px] tracking-[0.25em] text-inkwell/45"
          >
            ИНЖЕНЕР · ВАЙБКОДЕР · ЧЕЛОВЕК, ОТВЕЧАЮЩИЙ ЗА РЕЗУЛЬТАТ
          </motion.p>
        </div>
      </div>
    </section>
  );
}
