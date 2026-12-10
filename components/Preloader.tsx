"use client";

// Кинематографичный прелоадер: счётчик 0→100, шторка вверх.

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { useSite } from "./site-context";
import { CASE_ORIGIN_KEY, SKIP_HOME_PRELOADER_KEY } from "@/lib/case-navigation";

const WORDS = ["ИНИЦИАЛИЗАЦИЯ...", "ЗАГРУЖАЮ ВАЙБ...", "ЗАГРУЖАЮ БАЗУ...", "ПЕРЕКАТЫВАЮ МИРЫ..."];

// На сервере layout-эффекта нет. На клиенте он срабатывает до paint,
// поэтому при возврате с кейса шторка не успевает мигнуть.
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

export default function Preloader() {
  const { markLoaded } = useSite();
  const rootRef = useRef<HTMLDivElement>(null);
  const numRef = useRef<HTMLSpanElement>(null);
  const wordRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);
  const skippedRef = useRef(false);

  // Возврат с кейса: главная уже была показана — прелоадер не повторяем.
  useIsoLayoutEffect(() => {
    if (sessionStorage.getItem(SKIP_HOME_PRELOADER_KEY) !== "1") return;
    sessionStorage.removeItem(SKIP_HOME_PRELOADER_KEY);
    sessionStorage.removeItem(CASE_ORIGIN_KEY);
    skippedRef.current = true;
    markLoaded();
    setGone(true);
  }, [markLoaded]);

  useEffect(() => {
    if (skippedRef.current) return;
    const root = rootRef.current;
    if (!root) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const countDuration = reduced ? 0.4 : 2.1;

    // Слова по кругу
    let wi = 0;
    const wordTimer = window.setInterval(() => {
      if (wordRef.current) wordRef.current.textContent = WORDS[wi % WORDS.length];
      wi += 1;
    }, 650);

    const counter = { v: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        window.clearInterval(wordTimer);
        tl.kill();
        markLoaded();
        setGone(true);
      },
    });

    tl.to(counter, {
      v: 100,
      duration: countDuration,
      ease: "power2.inOut",
      onUpdate: () => {
        if (numRef.current) numRef.current.textContent = String(Math.round(counter.v)).padStart(3, "0");
      },
    }, 0)
      .to(barRef.current, { scaleX: 1, duration: countDuration, ease: "power2.inOut" }, 0)
      // Разлет: контент уходит вверх-вниз, шторка поднимается следом
      .to(".preload-center", { y: -60, opacity: 0, duration: 0.5, ease: "power2.in" }, "+=0.15")
      .to(".preload-num, .preload-label", { opacity: 0, y: 30, duration: 0.5, ease: "power2.in" }, "<")
      .to(root, { yPercent: -100, duration: 0.9, ease: "power4.inOut" }, "-=0.25");

    return () => {
      window.clearInterval(wordTimer);
      tl.kill();
    };
  }, [markLoaded]);

  if (gone) return null;

  return (
    <div
      ref={rootRef}
      aria-hidden
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-ink px-6 pb-8 pt-8 sm:px-10"
    >
      {/* верх — моно-метка */}
      <div className="preload-label flex items-center justify-between font-mono text-[10px] tracking-[0.4em] text-white/30">
        <span>VASILYEVICH.DEV</span>
        <span className="hidden sm:block">БАЗА + ИИ = РЕЗУЛЬТАТ</span>
      </div>

      {/* центр — слово и большая типографика */}
      <div className="preload-center flex flex-col items-center gap-6 text-center">
        <span ref={wordRef} className="font-mono text-xs tracking-[0.5em] text-white/50">
          ИНИЦИАЛИЗАЦИЯ...
        </span>
        <p className="font-display text-[clamp(2.4rem,9vw,7rem)] font-black uppercase leading-[1.05] text-white">
          <span className="block">Даниил</span>
          <span className="block text-gradient-chrome">Васильевич</span>
        </p>
      </div>

      {/* низ — Huge % + прогресс-линия */}
      <div>
        <div className="flex items-end justify-between">
          <span className="preload-label font-mono text-[10px] tracking-[0.4em] text-white/30">
            ИЗОБРЕТАЮ РУЧКАМИ
          </span>
          <span className="preload-num font-display text-6xl sm:text-8xl font-black text-white tabular-nums">
            <span ref={numRef}>000</span>
            <span className="text-gradient-chrome">%</span>
          </span>
        </div>
        <div className="mt-4 h-px w-full bg-white/10">
          <div ref={barRef} className="h-full origin-left scale-x-0 bg-white" />
        </div>
      </div>
    </div>
  );
}
