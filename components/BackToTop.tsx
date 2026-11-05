"use client";

// Магнитная кнопка «наверх», появляющаяся после небольшого скролла.

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Magnetic from "./Magnetic";
import { useSite } from "./site-context";

export default function BackToTop() {
  const { loaded, scrollTo } = useSite();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!loaded) return;
    const onScroll = () => setVisible(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [loaded]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.8 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-6 right-6 z-40 md:bottom-8 md:right-8"
        >
          <Magnetic strength={0.4}>
            <button
              onClick={() => scrollTo(0)}
              aria-label="Наверх"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 bg-ink/85 font-mono text-lg text-gold backdrop-blur transition-colors hover:border-gold"
            >
              ↑
            </button>
          </Magnetic>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
