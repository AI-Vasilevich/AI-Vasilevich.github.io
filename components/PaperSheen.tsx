"use client";

// Бумажный мир — пакет фоновых фишек: (1) световое пятно за курсором
// с lerp-инерцией (на touch — дрейф Лиссажу, reduced — статика), (2)
// чертёжные орнаменты: пунктирное кольцо с меткой-заусенцем (медленное
// вращение), сплошное кольцо и перекрестие с подписью FIG — оба кольца
// с параллаксом по скроллу. Всё — чернильные волос-линии, слой живёт
// ВНУТРИ секции: над её непрозрачным фоном, под контентом (секции нужен
// isolate — иначе слой z-[-1] уйдёт ПОД фон секции). Жёсткий срез
// миров не нарушает.

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { usePointerFine, useReducedMotion } from "@/lib/hooks";

interface PaperSheenProps {
  drift?: number;
  label?: string;
}

export default function PaperSheen({ drift = 0, label = "FIG. 01" }: PaperSheenProps) {
  const blobRef = useRef<HTMLDivElement>(null);
  const ringARef = useRef<HTMLDivElement>(null);
  const ringBRef = useRef<HTMLDivElement>(null);
  const parARef = useRef<HTMLDivElement>(null);
  const parBRef = useRef<HTMLDivElement>(null);
  const fine = usePointerFine();
  const reduced = useReducedMotion();

  // Пятно: тянется за курсором внутри секции, свет «задерживается»
  useEffect(() => {
    const blob = blobRef.current;
    const section = blob?.parentElement?.parentElement; // обёртка → секция
    if (!blob || !section) return;

    const half = { x: blob.offsetWidth / 2, y: blob.offsetHeight / 2 };

    let raf = 0;
    let running = false;
    let inView = false;
    let tx = 0.5;
    let ty = 0.42;
    let x = tx;
    let y = ty;
    const t0 = performance.now();

    // Курсор внутри секции → нормированные координаты
    const onMove = (e: MouseEvent) => {
      const r = section.getBoundingClientRect();
      tx = Math.min(1.06, Math.max(-0.06, (e.clientX - r.left) / r.width));
      ty = Math.min(1.06, Math.max(-0.06, (e.clientY - r.top) / r.height));
      start();
    };

    const loop = (now: number) => {
      if (!fine) {
        // Автономный дрейф по Лиссажу — бумага «дышит» без курсора
        const t = (now - t0) / 1000;
        tx = 0.5 + Math.sin(t * 0.21 + drift) * 0.3;
        ty = 0.42 + Math.cos(t * 0.16 + drift * 2) * 0.24;
      }
      x += (tx - x) * 0.045;
      y += (ty - y) * 0.045;
      blob.style.transform = `translate3d(${(x * section.clientWidth - half.x).toFixed(1)}px, ${(
        y * section.clientHeight - half.y
      ).toFixed(1)}px, 0)`;

      // С мышью пятно замирает, догнав курсор; без мыши дрейф бесконечен.
      if (fine && Math.abs(tx - x) < 0.0005 && Math.abs(ty - y) < 0.0005) {
        running = false;
        return;
      }
      raf = requestAnimationFrame(loop);
    };

    function start() {
      if (running || !inView) return;
      running = true;
      raf = requestAnimationFrame(loop);
    }

    // Вне экрана (секция не видна) пятно и его rAF-цикл не нужны.
    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView) {
          start();
        } else {
          cancelAnimationFrame(raf);
          running = false;
        }
      },
      { rootMargin: "120px" }
    );

    if (reduced) {
      // Статичное положение — чуть выше центра секции
      blob.style.transform = `translate3d(${(section.clientWidth * 0.5 - half.x).toFixed(1)}px, ${(
        section.clientHeight * 0.42 - half.y
      ).toFixed(1)}px, 0)`;
      return;
    }

    if (fine) window.addEventListener("mousemove", onMove, { passive: true });
    io.observe(section);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("mousemove", onMove);
    };
  }, [fine, reduced, drift]);

  // Орнаменты: кольца вращаются, обёртки плывут с параллаксом
  useEffect(() => {
    const ringA = ringARef.current;
    const ringB = ringBRef.current;
    const parA = parARef.current;
    const parB = parBRef.current;
    const section = blobRef.current?.parentElement?.parentElement;
    if (!ringA || !ringB || !parA || !parB || !section) return;

    let rotateA: gsap.core.Tween | null = null;
    let rotateB: gsap.core.Tween | null = null;

    const ctx = gsap.context(() => {
      if (!reduced) {
        rotateA = gsap.to(ringA, { rotation: 360, duration: 90, ease: "none", repeat: -1 });
        rotateB = gsap.to(ringB, { rotation: -360, duration: 130, ease: "none", repeat: -1 });
      }
      gsap.to(parA, {
        yPercent: -14,
        ease: "none",
        scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: 1 },
      });
      gsap.to(parB, {
        yPercent: 10,
        ease: "none",
        scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: 1 },
      });
    }, section);

    // Бесконечные вращения не тикают, пока секция вне экрана.
    const io = new IntersectionObserver(
      ([entry]) => {
        for (const tween of [rotateA, rotateB]) {
          if (!tween) continue;
          if (entry.isIntersecting) tween.resume();
          else tween.pause();
        }
      },
      { rootMargin: "200px" }
    );
    io.observe(section);

    return () => {
      io.disconnect();
      ctx.revert();
    };
  }, [reduced]);

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-[-1] overflow-hidden">
      {/* Световое пятно */}
      <div
        ref={blobRef}
        className="absolute left-0 top-0 h-[38rem] w-[38rem] rounded-full will-change-transform"
        style={{
          background:
            "radial-gradient(closest-side, rgba(20,20,20,0.06) 0%, rgba(20,20,20,0.02) 46%, transparent 72%)",
        }}
      />

      {/* Кольцо A: пунктирное «чертёжное», вращается, метка выдаёт движение */}
      <div
        ref={parARef}
        className="absolute -right-32 -top-24 h-[30rem] w-[30rem] will-change-transform sm:-right-16"
      >
        <div ref={ringARef} className="relative h-full w-full rounded-full border border-dashed border-inkwell/10">
          <span aria-hidden className="absolute left-1/2 top-[-3px] h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-inkwell/20" />
        </div>
      </div>

      {/* Кольцо B: сплошное, контр-вращение */}
      <div
        ref={parBRef}
        className="absolute -left-40 bottom-[4%] h-[20rem] w-[20rem] will-change-transform sm:-left-24"
      >
        <div ref={ringBRef} className="relative h-full w-full rounded-full border border-inkwell/[0.07]">
          <span aria-hidden className="absolute left-1/2 top-[-2px] h-1 w-1 -translate-x-1/2 rounded-full bg-inkwell/15" />
        </div>
      </div>

      {/* Перекрестие + подпись чертежа */}
      <span className="absolute left-[7%] top-[9%] font-mono text-base leading-none text-inkwell/20">+</span>
      <span className="absolute right-[8%] top-[6%] font-mono text-[10px] tracking-[0.3em] text-inkwell/25">{label}</span>
    </div>
  );
}
