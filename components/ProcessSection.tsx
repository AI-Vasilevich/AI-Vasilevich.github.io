"use client";

// 05 / ПРОЦЕСС — бумажный мир: 4 шага с чернильной линией прогресса
// (scrub по скроллу); справа — sticky 3D-модель орбит (ProcessModel),
// точка которой = прогресс шагов.

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "@/lib/gsap";
import { PROCESS_STEPS } from "@/data/process";
import PaperSheen from "./PaperSheen";
import ProcessModel from "./ProcessModel";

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
    <section id="process" data-world="paper" className="world-paper relative isolate scroll-mt-24 py-28 md:py-40">
      <PaperSheen drift={1.6} />
      <div className="container-x">
        <p className="section-label mb-6">05 / ПРОЦЕСС</p>
        <h2 className="max-w-3xl font-display text-[clamp(1.9rem,5.2vw,4rem)] font-black uppercase leading-[1.02] text-inkwell">
          Как это <span className="text-inkwell/60">работает</span>
        </h2>

        <div ref={wrapRef} className="relative mt-16 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(300px,24rem)] lg:gap-20">
          {/* 3D-модель: sticky на десктопе, компактный блок на мобиле */}
          <div className="order-1 lg:order-2">
            <div className="lg:sticky lg:top-28">
              <ProcessModel trackRef={wrapRef} className="h-64 w-full sm:h-72 lg:h-[23rem]" />
              <p className="mt-3 text-center font-mono text-[10px] tracking-[0.25em] text-inkwell/40">
                ФИГ. 01 — ЭТАПЫ ВОКРУГ ЯДРА ЗАДАЧИ
              </p>
            </div>
          </div>

          {/* Шаги */}
          <div className="relative order-2 lg:order-1">
            {/* Трек линии */}
            <div aria-hidden className="absolute bottom-6 left-[23px] top-2 w-px bg-black/10">
              <div ref={lineRef} className="h-full w-px origin-top scale-y-0 bg-gradient-to-b from-inkwell via-inkwell/70 to-inkwell/20" />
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
                  className="absolute left-[23px] top-3 h-3 w-3 -translate-x-1/2 rounded-full border border-inkwell bg-paper"
                  style={{ boxShadow: "0 0 18px rgba(20,20,20,0.18)" }}
                />

                <div className="flex flex-wrap items-center gap-4">
                  <span className="font-mono text-xs text-inkwell/55">{step.index}</span>
                  <h3 className="font-display text-xl font-extrabold uppercase text-inkwell md:text-2xl">
                    {step.title}
                  </h3>
                  <span className="rounded-full border border-black/15 px-3 py-1 font-mono text-[10px] tracking-[0.15em] text-inkwell/50">
                    {step.duration.toUpperCase()}
                  </span>
                </div>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-inkwell/65 sm:text-base">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        <p className="mt-14 font-mono text-[10px] tracking-[0.25em] text-inkwell/40">
          НА КАЖДОМ ШАГЕ ТЫ ВИДИШЬ ПРОМЕЖУТОЧНЫЙ РЕЗУЛЬТАТ — БЕЗ «ПОЧТИ ГОТОВО»
        </p>
      </div>
    </section>
  );
}
