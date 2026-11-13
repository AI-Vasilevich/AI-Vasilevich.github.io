"use client";

// Универсальная модалка: затемнение + панель, Escape, блок скролла.
// Кнопка ✕ живёт на обёртке панели (не в скроллящемся контенте) —
// всегда в углу, плашка с фоном, контент прокручивается под ней.

import { useEffect, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useSite } from "./site-context";

interface ModalShellProps {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  label: string;
}

export default function ModalShell({ open, onClose, children, label }: ModalShellProps) {
  const { lockScroll } = useSite();

  // Блокировка скролла + закрытие по Escape
  useEffect(() => {
    lockScroll(open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      lockScroll(false);
    };
  }, [open, onClose, lockScroll]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-end justify-center p-4 sm:items-center sm:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          {/* Затемнение */}
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden
          />

          {/* Обёртка панели — крестик привязан к ней, не к скроллу */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={label}
            initial={{ y: 56, scale: 0.96, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: 40, scale: 0.97, opacity: 0 }}
            transition={{ type: "spring", stiffness: 320, damping: 30 }}
            className="relative w-full max-w-2xl"
          >
            {/* Кнопка закрытия: плашка поверх всего контента */}
            <button
              onClick={onClose}
              aria-label="Закрыть"
              className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-ink/85 font-mono text-sm text-white/70 backdrop-blur transition-colors hover:border-white/60 hover:text-white"
            >
              ✕
            </button>

            {/* Скроллящаяся панель */}
            <div className="max-h-[85vh] overflow-y-auto rounded-2xl border border-white/10 bg-panel p-6 shadow-2xl sm:p-10">
              {children}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
