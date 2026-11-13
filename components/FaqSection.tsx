"use client";

// 08 / ВОПРОСЫ — FAQ-аккордеон с плавной анимацией.

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FAQ } from "@/data/faq";

export default function FaqSection() {
  const [open, setOpen] = useState<number>(0);

  return (
    <section id="faq" className="scroll-mt-24 py-28 md:py-40">
      <div className="container-x grid gap-12 lg:grid-cols-[380px_1fr]">
        <div>
          <p className="section-label mb-6">08 / ВОПРОСЫ</p>
          <h2 className="font-display text-[clamp(1.4rem,2.6vw,2.25rem)] font-black uppercase leading-[1.15] text-white">
            <span className="block">Спрашивают</span>
            <span className="block text-gradient-chrome">чаще всего</span>
          </h2>
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-white/45">
            Не нашёл свой вопрос — напиши в Telegram, отвечу лично и честно.
          </p>
        </div>

        <div>
          {FAQ.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={i} className="border-b border-white/10">
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  className="group flex w-full items-center gap-5 py-6 text-left"
                >
                  <span className={`font-mono text-[11px] ${isOpen ? "text-chrome" : "text-white/30"}`}>
                    Q{String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={`flex-1 font-display text-base font-bold uppercase sm:text-lg md:text-xl transition-colors ${
                      isOpen ? "text-white" : "text-white/70 group-hover:text-white"
                    }`}
                  >
                    {item.q}
                  </span>
                  <motion.span
                    aria-hidden
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.3 }}
                    className={`text-2xl font-light transition-colors ${isOpen ? "text-chrome" : "text-white/40"}`}
                  >
                    +
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-7 pl-10 text-sm leading-relaxed text-white/55 sm:pl-11">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
