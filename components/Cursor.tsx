"use client";

// Кастомный курсор: белые точка и кольцо с mix-blend-difference —
// сами инвертируются на «бумажных» мирах (фотонегатив).
// Хук usePointerFine() выставляется после монтирования → эффект
// перезапускается с deps [fine], когда флаг меняется; к тому моменту
// DOM уже отрисован, рефки валидны (та же схема, что у AmbientGlow).

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { usePointerFine } from "@/lib/hooks";

export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const fine = usePointerFine();

  useEffect(() => {
    if (!fine) return;
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Старт — центр вьюпорта, невидимы; появятся при первом движении мыши
    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let dx = mx;
    let dy = my;
    let rx = mx;
    let ry = my;
    let raf = 0;
    let hiddenByFrame = false;

    gsap.set([dot, ring], { x: mx, y: my, opacity: 0 });

    const appear = () => {
      gsap.to(dot, { opacity: 1, duration: 0.3, overwrite: "auto" });
      gsap.to(ring, { opacity: 0.8, duration: 0.3, overwrite: "auto" });
      window.removeEventListener("mousemove", appear);
    };
    window.addEventListener("mousemove", appear);

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      // Вернулись из iframe: iframe не пропускает mousemove наружу,
      // поэтому показываем курсор на первом же событии родителя.
      if (hiddenByFrame) {
        hiddenByFrame = false;
        gsap.to(dot, { opacity: 1, duration: 0.15, overwrite: "auto" });
        gsap.to(ring, { opacity: 0.8, duration: 0.15, overwrite: "auto" });
      }
      startLoop();
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;

      // Окно кейса — iframe: внутри него свой документ и свой курсор.
      // Внешняя точка/кольцо замирают на границе окна, поэтому сразу
      // прячем их, чтобы визуально работал курсор самого демо.
      if (target?.tagName === "IFRAME") {
        hiddenByFrame = true;
        gsap.killTweensOf([dot, ring]);
        gsap.set([dot, ring], { opacity: 0 });
        gsap.set(ring, { scale: 1 });
        return;
      }

      const interactive = target?.closest("a, button, [role='button'], [data-cursor]");
      gsap.to(ring, {
        scale: interactive ? 1.8 : 1,
        opacity: interactive ? 0.95 : 0.8,
        duration: 0.35,
        overwrite: "auto",
      });
    };

    // Точка и кольцо обновляются каждый кадр, пока не догнали курсор.
    // В покое rAF-цикл спит — не жжём кадры на неподвижной мыши.
    // При reduced motion инерции нет — следуют мгновенно.
    const dotK = reduced ? 1 : 0.5;
    const ringK = reduced ? 1 : 0.16;
    let running = false;

    const loop = () => {
      dx += (mx - dx) * dotK;
      dy += (my - dy) * dotK;
      rx += (mx - rx) * ringK;
      ry += (my - ry) * ringK;
      gsap.set(dot, { x: dx, y: dy });
      gsap.set(ring, { x: rx, y: ry });
      const settled =
        Math.abs(mx - dx) < 0.08 &&
        Math.abs(my - dy) < 0.08 &&
        Math.abs(mx - rx) < 0.08 &&
        Math.abs(my - ry) < 0.08;
      if (settled) {
        running = false;
        return;
      }
      raf = requestAnimationFrame(loop);
    };

    const startLoop = () => {
      if (running) return;
      running = true;
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousemove", appear);
      window.removeEventListener("mouseover", onOver);
      cancelAnimationFrame(raf);
      gsap.killTweensOf([dot, ring]);
    };
  }, [fine]);

  if (!fine) return null;

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 h-2.5 w-2.5 rounded-full bg-white"
        style={{ marginLeft: -5, marginTop: -5, opacity: 0, zIndex: 9999, mixBlendMode: "difference" }}
      />
      <div
        ref={ringRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 h-11 w-11 rounded-full border border-white"
        style={{ marginLeft: -22, marginTop: -22, opacity: 0, zIndex: 9999, mixBlendMode: "difference" }}
      />
    </>
  );
}
