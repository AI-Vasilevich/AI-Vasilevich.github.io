"use client";

// 05 / ПРОЦЕСС — 4 шага с золотой линией прогресса (scrub по скроллу).

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "@/lib/gsap";
import { PROCESS_STEPS } from "@/data/process";

export default function ProcessSection() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  // Линия прогресса растёт по мере скролла
  useEffect(() => {
    const wrap = wrapRef.current;
    const line = lineRef.current;
    if (!wrap || !line) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: wrap, start: "top 65%", end: "bottom 70%", scrub: 1 },
        }
      );
    }, wrap);
    return () => ctx.revert();
  }, []);

  return (
    <section id="process" className="scroll-mt-24 py-28 md:py-40">
      <div className="container-x">
        <p className="section-label mb-6">05 / ПРОЦЕСС</p>
        <h2 className="max-w-3xl font-display text-[clamp(1.9rem,5.2vw,4rem)] font-black uppercase leading-[1.02] text-white">
          Как это <span className="text-gradient-gold">работает</span>
        </h2>

        <div ref={wrapRef} className="relative mt-16">
          {/* Трек линии */}
          <div aria-hidden className="absolute bottom-6 left-[23px] top-2 w-px bg-white/10">
            <div ref={lineRef} className="h-full w-px origin-top scale-y-0 bg-gradient-to-b from-gold via-gold/70 to-gold/30" />
          </div>

          {PROCESS_STEPS.map((step, i) => (
            <motion.div
              key={step.index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-70px" }}
              transition={{ duration: 0.7, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="relative mb-14 pl-14 last:mb-0 sm:pl-16"
            >
              {/* Узел */}
              <motion.span
                aria-hidden
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, margin: "-70px" }}
                transition={{ duration: 0.45, delay: 0.2, type: "spring", stiffness: 300, damping: 18 }}
                className="absolute left-[23px] top-3 h-3 w-3 -translate-x-1/2 rounded-full border border-gold bg-ink"
                style={{ boxShadow: "0 0 18px rgba(232,193,90,0.5)" }}
              />

              <div className="flex flex-wrap items-center gap-4">
                <span className="font-mono text-xs text-gold/80">{step.index}</span>
                <h3 className="font-display text-xl font-extrabold uppercase text-white md:text-2xl">
                  {step.title}
                </h3>
                <span className="rounded-full border border-white/10 px-3 py-1 font-mono text-[10px] tracking-[0.15em] text-white/45">
                  {step.duration.toUpperCase()}
                </span>
              </div>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/55 sm:text-base">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>

        <p className="mt-14 font-mono text-[10px] tracking-[0.25em] text-white/30">
          НА КАЖДОМ ШАГЕ ТЫ ВИДИШЬ ПРОМЕЖУТОЧНЫЙ РЕЗУЛЬТАТ — БЕЗ «ПОЧТИ ГОТОВО»
        </p>
      </div>
    </section>
  );
}
