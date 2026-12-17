"use client";

// Hero: имя посимвольно, статус, декоративное окно терминала (автопьеса),
// магнитные CTA, параллакс.

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useReducedMotion } from "@/lib/hooks";
import { useSite } from "./site-context";
import { SplitChars } from "./SplitChars";
import Magnetic from "./Magnetic";
import TerminalWindow from "./TerminalWindow";
import { SITE } from "@/config/site";

export default function Hero() {
  const { loaded, scrollTo } = useSite();
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  // Раннее скрытие символов имени сразу после маунта: к концу прелоадера
  // имя уже скрыто — нет вспышки «видимое → пропало» из-за fromTo.
  // При reduced motion ничего не скрываем: имя видно сразу, статично.
  useEffect(() => {
    if (reduced) return;
    const section = sectionRef.current;
    if (!section) return;
    const hide = gsap.context(() => {
      gsap.set(".split-char", { yPercent: 120, rotate: 7, opacity: 0 });
    }, section);
    return () => hide.revert();
  }, [reduced]);

  // Входные анимации после прелоадера + параллакс-скраб
  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    if (!section || !content) return;

    const ctx = gsap.context(() => {
      if (loaded) {
        if (!reduced) {
          // Посимвольное появление; после завершения чистим inline-стили,
          // чтобы финальный кадр был статичным и градиент рисовался чисто.
          gsap.fromTo(
            ".split-char",
            { yPercent: 120, rotate: 7, opacity: 0 },
            {
              yPercent: 0,
              rotate: 0,
              opacity: 1,
              duration: 1.15,
              ease: "power4.out",
              stagger: 0.024,
              onComplete: () => gsap.set(".split-char", { clearProps: "transform,opacity" }),
            }
          );
        }
        gsap.fromTo(
          "[data-hero-fade]",
          { y: 28, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9, stagger: 0.1, delay: 0.65, ease: "power3.out" }
        );
        gsap.fromTo(
          "[data-hero-line]",
          { scaleX: 0 },
          { scaleX: 1, duration: 1.4, ease: "power3.inOut" }
        );
      }

      // Параллакс: контент уезжает медленнее и гаснет
      gsap.to(content, {
        yPercent: 14,
        opacity: 0.2,
        ease: "none",
        scrollTrigger: { trigger: section, start: "top top", end: "bottom top", scrub: true },
      });

      gsap.to(".hero-watermark", {
        yPercent: -12,
        ease: "none",
        scrollTrigger: { trigger: section, start: "top top", end: "bottom top", scrub: true },
      });
    }, section);

    return () => ctx.revert();
  }, [loaded, reduced]);

  return (
    <section ref={sectionRef} id="top" className="relative flex min-h-[100svh] flex-col overflow-hidden">
      {/* Водяной знак */}
      <span
        aria-hidden
        className="hero-watermark pointer-events-none absolute right-[-4vw] top-[8vh] hidden select-none font-display text-[40vw] font-black leading-none text-stroke opacity-25 sm:block"
      >
        ДТ
      </span>

      {/* Контент */}
      <div ref={contentRef} className="container-x relative z-10 flex flex-1 flex-col justify-center pb-24 pt-24 sm:pt-28">
        {/* Статус */}
        <p data-hero-fade className="section-label mb-6 sm:mb-8">
          {SITE.status}
        </p>

        {/* Имя */}
        {/* Имя: кегль подобран так, чтобы «ВАСИЛЬЕВИЧ» (Unbounded Black, ~9.4em)
            помещался в экран на всех ширинах: на мобиле 8.8vw от 1.75rem,
            с md — прежний крупный 9.4vw до 8.6rem. */}
        <h1 className="font-display font-black uppercase leading-[0.95] whitespace-nowrap">
          <span className="block text-[clamp(1.75rem,8.8vw,6.3rem)] text-white md:text-[clamp(3.4rem,9.4vw,8.6rem)]">
            <SplitChars text={SITE.nameLines[0]} />
          </span>
          <span className="mt-1 block text-[clamp(1.75rem,8.8vw,6.3rem)] sm:pl-[0.12em] md:pl-[0.3em] md:text-[clamp(3.4rem,9.4vw,8.6rem)]">
            <SplitChars text={SITE.nameLines[1]} gradient />
          </span>
        </h1>

        {/* Единственная золотая волос-линия сайта — подпись под именем */}
        <span
          aria-hidden
          data-hero-line
          className="mt-5 block h-px w-24 origin-left bg-gold/90 sm:w-36"
        />

        {/* Декоративное окно терминала — автопьеса после прелоадера */}
        <div data-hero-fade className="mt-6">
          <TerminalWindow start={loaded} className="mx-auto h-[clamp(200px,25vh,280px)] max-w-2xl" />
        </div>

        {/* Формула УТП + CTA */}
        <div data-hero-fade className="mt-8 flex flex-wrap items-center gap-4">
          <span className="rounded-full border border-white/20 px-4 py-2 font-mono text-[11px] tracking-[0.2em] text-white/75">
            БАЗА <span className="text-white/40">+</span> ИИ <span className="text-white/40">=</span> РЕЗУЛЬТАТ
          </span>
          <span className="font-mono text-[11px] tracking-[0.2em] text-white/35">// а не просто ИИ</span>
          <Magnetic strength={0.3} className="sm:ml-auto">
            <button onClick={() => scrollTo("#contacts")} className="btn-cta">
              {SITE.cta} <span aria-hidden>→</span>
            </button>
          </Magnetic>
          <Magnetic strength={0.25}>
            <button onClick={() => scrollTo("#portfolio")} className="btn-ghost">
              СМОТРЕТЬ КЕЙСЫ
            </button>
          </Magnetic>
        </div>
      </div>

      {/* Вертикальная метка */}
      <p
        aria-hidden
        data-hero-fade
        className="absolute bottom-24 right-6 hidden rotate-90 origin-bottom-right font-mono text-[10px] tracking-[0.4em] text-white/25 xl:block"
      >
        PORTFOLIO — 2026 — NOVOSIBIRSK
      </p>

      {/* Скролл-хинт */}
      <div data-hero-fade className="pointer-events-none absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-center">
        <p className="font-mono text-[10px] tracking-[0.4em] text-white/35">СКРОЛЛ</p>
        <span aria-hidden className="mt-2 block animate-bounce text-chrome">
          ↓
        </span>
      </div>
    </section>
  );
}
