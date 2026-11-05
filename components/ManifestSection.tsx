"use client";

// 01 / МАНИФЕСТ — построчный reveal текста при скролле,
// фото-заглушка с глитчем, счётчики фактов.

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { gsap } from "@/lib/gsap";
import { MANIFEST } from "@/data/manifest";
import Counter from "./Counter";
import { SECTIONS } from "@/config/site";

export default function ManifestSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [glitchKey, setGlitchKey] = useState(0);
  const label = SECTIONS.about.label;

  // Построчный reveal: каждая строка выезжает из overflow-контейнера
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const ctx = gsap.context(() => {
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
    }, section);
    return () => ctx.revert();
  }, []);

  // Периодический ре-глитч
  useEffect(() => {
    const id = window.setInterval(() => setGlitchKey((k) => k + 1), 4200);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section ref={sectionRef} id="about" className="relative scroll-mt-24 py-28 md:py-40">
      <div className="container-x grid gap-16 lg:grid-cols-[1fr_360px] lg:gap-12">
        {/* Манифест */}
        <div className="manifest-block">
          <p className="section-label mb-10">
            01 / {label}
          </p>

          <div className="flex flex-col gap-8 text-lg font-semibold leading-snug text-white/85 sm:gap-10 sm:text-2xl md:text-[1.9rem] md:leading-[1.3]">
            {MANIFEST.paragraphs.map((paragraph, gi) => (
              <p key={gi} className="space-y-0">
                {paragraph.map((line, li) => (
                  <span key={li} className="block overflow-hidden pb-0.5">
                    <span
                      className={`manifest-line block ${
                        MANIFEST.highlight.includes(line) ? "text-gradient-gold" : ""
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
          <div className="mt-16 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-white/10 pt-12 md:mt-20 md:grid-cols-4">
            {MANIFEST.facts.map((f) => (
              <Counter key={f.label} value={f.value} suffix={f.suffix} label={f.label} />
            ))}
          </div>
        </div>

        {/* Фото-заглушка с глитчем */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-white/10"
          >
            {/* Градиентный фон */}
            <div
              className="absolute inset-0"
              style={{
                backgroundImage:
                  "radial-gradient(120% 100% at 50% 125%, rgba(232,193,90,0.35) 0%, transparent 55%), linear-gradient(160deg, #0a0a0a 0%, #161309 60%, #2c2210 100%)",
              }}
            />
            {/* Силуэт (без реальных фото) */}
            <div aria-hidden className="absolute inset-0">
              <div className="absolute left-1/2 top-[26%] h-[22%] w-[38%] -translate-x-1/2 rounded-full bg-black/60 blur-[2px]" />
              <div className="absolute left-1/2 top-[46%] h-[48%] w-[74%] -translate-x-1/2 rounded-t-full bg-black/60 blur-[2px]" />
            </div>

            {/* Подпись с глитч-слоями */}
            <div className="absolute inset-x-0 bottom-10 text-center">
              <span key={glitchKey} className="relative inline-block font-display text-2xl font-black uppercase tracking-wide text-white">
                ФОТО СКОРО
                <span aria-hidden className="glitch-a absolute inset-0">
                  ФОТО СКОРО
                </span>
                <span aria-hidden className="glitch-b absolute inset-0">
                  ФОТО СКОРО
                </span>
              </span>
              <p className="mt-3 font-mono text-[10px] tracking-[0.3em] text-white/40">{MANIFEST.photoName.toUpperCase()}</p>
            </div>
          </motion.div>

          {/* Бейдж под фото */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="mt-4 text-center font-mono text-[10px] tracking-[0.25em] text-white/30"
          >
            ИНЖЕНЕР · ВАЙБКОДЕР · ЧЕЛОВЕК, ОТВЕЧАЮЩИЙ ЗА РЕЗУЛЬТАТ
          </motion.p>
        </div>
      </div>
    </section>
  );
}
