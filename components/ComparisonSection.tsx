"use client";

// 02 / ПОЧЕМУ Я — «просто нейросеть» (серое стекло) vs «Даниил + нейросеть»
// (белая бумажная карточка с чернильным текстом и серебристым свечением).

import { motion } from "framer-motion";
import { COMPARISON } from "@/data/comparison";
import { useReducedMotion } from "@/lib/hooks";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const row = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
};

export default function ComparisonSection() {
  const reduced = useReducedMotion();
  const [ai, me] = COMPARISON;

  return (
    <section id="why" className="relative scroll-mt-24 py-28 md:py-40">
      <div className="container-x">
        <motion.div
          variants={container}
          initial={reduced ? "show" : "hidden"}
          whileInView={reduced ? undefined : "show"}
          viewport={{ once: true, margin: "-100px" }}
          animate={reduced ? "show" : undefined}
        >
          {/* Заголовок */}
          <p className="section-label mb-6">02 / ПРОТИВОПОСТАВЛЕНИЕ</p>
          <motion.h2
            variants={row}
            className="mb-16 max-w-4xl font-display text-[clamp(1.9rem,5.2vw,4rem)] font-black uppercase leading-[1.02] text-white"
          >
            Почему я, <span className="text-gradient-chrome">а не просто ИИ</span>
          </motion.h2>

          <div className="relative grid gap-6 md:grid-cols-2 md:gap-10">
            {/* Метка VS */}
            <motion.span
              aria-hidden
              variants={row}
              className="pointer-events-none absolute left-1/2 top-24 z-10 hidden -translate-x-1/2 font-display text-xl font-black text-white/40 md:block"
            >
              VS
            </motion.span>

            {/* СЛЕВА: просто нейросеть — тускло, серо */}
            <motion.div
              variants={row}
              className="rounded-2xl border border-white/10 bg-white/[0.02] p-8 md:p-10"
            >
              <p className="font-mono text-[10px] tracking-[0.3em] text-white/30">{ai.badge.toUpperCase()}</p>
              <h3 className="mt-4 font-display text-xl font-extrabold uppercase text-white/40 md:text-2xl">
                {ai.title}
              </h3>
              <ul className="mt-8 space-y-4">
                {ai.items.map((t) => (
                  <li key={t} className="flex items-start gap-3 text-sm leading-relaxed text-white/35 md:text-base">
                    <span aria-hidden className="mt-0.5 font-mono text-white/25">✕</span>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-10 border-t border-white/5 pt-6 font-mono text-[10px] tracking-[0.25em] text-white/20">
                СКОПИРОВАЛ · ВЫГРУЗИЛ · ЗАБЫЛ
              </p>
            </motion.div>

            {/* СПРАВА: Даниил + нейросеть — белая бумажная карточка */}
            <motion.div variants={row} className="relative overflow-hidden rounded-2xl border border-white/20 bg-white p-8 text-inkwell cta-glow md:p-10">
              {/* Анимированная чернильная линия сверху */}
              <motion.span
                aria-hidden
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-x-0 top-0 h-px origin-left bg-gradient-to-r from-inkwell via-inkwell/50 to-transparent"
              />
              <div
                aria-hidden
                className="absolute inset-0 opacity-60"
                style={{
                  backgroundImage:
                    "radial-gradient(90% 60% at 85% 0%, rgba(20,20,20,0.05) 0%, transparent 60%)",
                }}
              />
              <div className="relative">
                <p className="font-mono text-[10px] tracking-[0.3em] text-inkwell/55">{me.badge}</p>
                <h3 className="mt-4 font-display text-xl font-extrabold uppercase text-inkwell md:text-2xl">
                  <span className="text-inkwell">{me.title}</span>
                </h3>
                <ul className="mt-8 space-y-4">
                  {me.items.map((t) => (
                    <li key={t} className="flex items-start gap-3 text-sm leading-relaxed text-inkwell/80 md:text-base">
                      <span aria-hidden className="mt-0.5 font-mono font-bold text-inkwell">✓</span>
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-10 border-t border-black/10 pt-6 font-mono text-[10px] tracking-[0.25em] text-inkwell/55">
                  ПИШЕТ НЕЙРОСЕТЬЮ · ПРОВЕРЯЕТ · ОТВЕЧАЕТ
                </p>
              </div>
            </motion.div>
          </div>

          <motion.p variants={row} className="mt-10 text-center font-mono text-xs tracking-[0.25em] text-white/40">
            ФОРМУЛА: <span className="text-chrome">БАЗА + ИИ = РЕЗУЛЬТАТ</span> / А НЕ ПРОСТО ИИ
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
