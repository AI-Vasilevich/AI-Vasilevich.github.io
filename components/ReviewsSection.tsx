"use client";

// 07 / ОТЗЫВЫ — горизонтальная лента со скроллом и снапом.

import { motion } from "framer-motion";
import { REVIEWS } from "@/data/reviews";
import { CONTACTS } from "@/config/contacts";
import PaperSheen from "./PaperSheen";

export default function ReviewsSection() {
  return (
    <section id="reviews" data-world="paper" className="world-paper relative isolate scroll-mt-24 py-28 md:py-40">
      <PaperSheen drift={3.1} />
      <div className="container-x">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="section-label mb-6">07 / ОТЗЫВЫ</p>
            <h2 className="font-display text-[clamp(1.9rem,5.2vw,4rem)] font-black uppercase leading-[1.02] text-inkwell">
              Слова <span className="text-inkwell/60">клиентов</span>
            </h2>
          </div>
          <p className="font-mono text-[10px] tracking-[0.25em] text-inkwell/40">ЛИСТАЙ ВДОЛЬ →</p>
        </div>
      </div>

      {/* Лента */}
      <div className="relative">
        <div className="flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:px-8 [&::-webkit-scrollbar]:hidden">
          {REVIEWS.map((r, i) => (
            <motion.article
              key={r.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: Math.min(i, 3) * 0.07, ease: [0.22, 1, 0.36, 1] }}
              className="w-[85vw] max-w-[400px] shrink-0 snap-start rounded-2xl border border-black/10 bg-white p-7 shadow-[0_14px_40px_-24px_rgba(20,20,20,0.35)] md:p-8"
            >
              {/* Рейтинг */}
              <p className="font-mono text-sm tracking-[0.35em] text-inkwell" aria-label={`Оценка ${r.rating} из 5`}>
                {"★".repeat(r.rating)}
                <span className="text-inkwell/15">{"★".repeat(5 - r.rating)}</span>
              </p>
              <blockquote className="mt-5 text-[15px] leading-relaxed text-inkwell/80">
                «{r.text}»
              </blockquote>
              <p className="mt-6 font-mono text-xs font-bold tracking-[0.2em] text-inkwell">{r.name.toUpperCase()}</p>
              <p className="mt-1 font-mono text-[10px] tracking-[0.15em] text-inkwell/45">{r.role.toUpperCase()}</p>
            </motion.article>
          ))}

          {/* CTA-карточка в конце ленты: тёмный остров на бумаге */}
          <a
            href={CONTACTS.telegram.url}
            target="_blank"
            rel="noreferrer"
            className="group flex w-[85vw] max-w-[400px] shrink-0 snap-start flex-col items-start justify-between rounded-2xl border border-black/20 bg-inkwell p-7 text-white md:p-8"
          >
            <p className="font-mono text-xs text-chrome/80">ТВОЙ ОТЗЫВ ЗДЕСЬ?</p>
            <div>
              <p className="font-display text-xl font-extrabold uppercase leading-tight text-white md:text-2xl">
                Стань <span className="text-gradient-chrome">пятым</span> звёздным клиентом
              </p>
              <p className="mt-4 font-mono text-[11px] tracking-[0.2em] text-white/70 transition-colors group-hover:text-white">
                {CONTACTS.telegram.handle} →
              </p>
            </div>
          </a>
        </div>

        {/* Мягкое затухание краёв */}
        <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 hidden w-24 bg-gradient-to-l from-paper to-transparent" />
      </div>
    </section>
  );
}
