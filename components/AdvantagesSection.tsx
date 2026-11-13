"use client";

// 06 / ЧТО ТЫ ПОЛУЧАЕШЬ — условия работы: поддержка, подписка, прозрачность.

import { motion } from "framer-motion";
import { ADVANTAGES } from "@/data/advantages";
import { CONTACTS } from "@/config/contacts";
import Magnetic from "./Magnetic";

export default function AdvantagesSection() {
  return (
    <section id="advantages" className="scroll-mt-24 py-28 md:py-40">
      <div className="container-x">
        <div className="mb-16 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="section-label mb-6">06 / УСЛОВИЯ</p>
            <h2 className="max-w-3xl font-display text-[clamp(1.9rem,5.2vw,4rem)] font-black uppercase leading-[1.02] text-white">
              Что ты <span className="text-gradient-chrome">получаешь</span>
            </h2>
          </div>
          <Magnetic strength={0.25} className="hidden md:inline-block">
            <a href={CONTACTS.telegram.url} target="_blank" rel="noreferrer" className="btn-ghost">
              НАЧАТЬ →
            </a>
          </Magnetic>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {ADVANTAGES.map((a, i) => (
            <motion.div
              key={a.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-8 transition-colors duration-300 hover:border-white/30 md:p-10"
            >
              <div
                aria-hidden
                className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{ backgroundImage: "radial-gradient(70% 60% at 20% 0%, rgba(255,255,255,0.05) 0%, transparent 60%)" }}
              />
              <span aria-hidden className="relative font-mono text-3xl text-chrome/80 md:text-4xl">
                {a.glyph}
              </span>
              <h3 className="relative mt-6 font-display text-lg font-extrabold uppercase leading-tight text-white md:text-xl">
                {a.title}
              </h3>
              <p className="relative mt-4 text-sm leading-relaxed text-white/55">{a.text}</p>
              <span
                aria-hidden
                className="relative mt-8 inline-block font-mono text-[10px] tracking-[0.3em] text-white/25 transition-colors duration-300 group-hover:text-chrome/80"
              >
                0{i + 1} / ЛИЧНАЯ ГАРАНТИЯ
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
