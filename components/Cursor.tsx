"use client";

// Кастомный курсор: белые точка и кольцо с mix-blend-difference —
// сами инвертируются на «бумажных» мирах (фотонегатив).
// Хук usePointerFine() выставляется после монтирования → эффект
// перезапускается с deps [fine], когда флаг меняется; к тому моменту
// DOM уже отрисован, рефки валидны (та же схема, что у AmbientGlow).
//
// Окно кейса — same-origin iframe: события мыши не всплывают в родителя,
// а нативный курсор внутри демо рисует браузер. Поэтому в документ демо
// точечно добавляется cursor: none, а точка и кольцо ведутся по
// mousemove из iframe — кастомный курсор остаётся единственным.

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

    gsap.set([dot, ring], { x: mx, y: my, opacity: 0 });

    let revealed = false;
    const reveal = () => {
      if (revealed) return;
      revealed = true;
      gsap.to(dot, { opacity: 1, duration: 0.3, overwrite: "auto" });
      gsap.to(ring, { opacity: 0.8, duration: 0.3, overwrite: "auto" });
      window.removeEventListener("mousemove", reveal);
    };

    const setRingState = (target: Element | null) => {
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

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      reveal();
      startLoop();
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target instanceof Element ? e.target : null;

      // Точку входа задаёт родитель; дальше позицию ведёт мост из iframe.
      if (target?.tagName === "IFRAME") {
        mx = e.clientX;
        my = e.clientY;
        reveal();
        startLoop();
        setRingState(null);
        return;
      }

      setRingState(target);
    };

    // ── Мост в iframe кейса ──
    // Все демо лежат на своём origin, поэтому можем слушать их документ
    // напрямую. Для каждого нового документа: скрываем нативный курсор
    // (и собственный курсор демо), пересчитываем координаты в систему
    // родителя и кормим ими тот же rAF-цикл.
    const frameCleanups = new Set<() => void>();
    const frameLoads = new Map<HTMLIFrameElement, () => void>();
    const boundDocs = new WeakSet<Document>();

    const attachDoc = (iframe: HTMLIFrameElement) => {
      let doc: Document | null = null;
      try {
        doc = iframe.contentDocument;
      } catch {
        return;
      }
      if (!doc?.documentElement || boundDocs.has(doc)) return;
      boundDocs.add(doc);

      const style = doc.createElement("style");
      style.textContent =
        '* { cursor: none !important; } .cursor[aria-hidden="true"] { display: none !important; }';
      (doc.head ?? doc.documentElement).appendChild(style);

      const frameMove = (e: MouseEvent) => {
        const r = iframe.getBoundingClientRect();
        mx = r.left + iframe.clientLeft + e.clientX;
        my = r.top + iframe.clientTop + e.clientY;
        reveal();
        startLoop();
      };
      const frameOver = (e: MouseEvent) => {
        // target приходит из документа iframe — instanceof Element из
        // родительского realm его не признаёт; closest доступен и так.
        setRingState(e.target as Element | null);
      };
      const frameLeave = () => setRingState(null);

      doc.addEventListener("mousemove", frameMove, { passive: true });
      doc.addEventListener("mouseover", frameOver, { passive: true });
      doc.documentElement.addEventListener("mouseleave", frameLeave);

      frameCleanups.add(() => {
        doc.removeEventListener("mousemove", frameMove);
        doc.removeEventListener("mouseover", frameOver);
        doc.documentElement.removeEventListener("mouseleave", frameLeave);
        style.remove();
      });
    };

    const setupFrame = (iframe: HTMLIFrameElement) => {
      if (frameLoads.has(iframe)) return;
      const onLoad = () => attachDoc(iframe);
      frameLoads.set(iframe, onLoad);
      iframe.addEventListener("load", onLoad);
      attachDoc(iframe);
    };

    document.querySelectorAll("iframe").forEach((frame) => setupFrame(frame));

    // Кейсы монтируются/размонтируются в общем layout — ловим новые iframe.
    const observer = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        for (const node of mutation.addedNodes) {
          if (!(node instanceof Element)) continue;
          if (node instanceof HTMLIFrameElement) setupFrame(node);
          node.querySelectorAll("iframe").forEach((frame) => setupFrame(frame));
        }
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });

    window.addEventListener("mousemove", reveal);
    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });

    return () => {
      observer.disconnect();
      frameLoads.forEach((onLoad, iframe) => iframe.removeEventListener("load", onLoad));
      frameCleanups.forEach((cleanup) => cleanup());
      window.removeEventListener("mousemove", reveal);
      window.removeEventListener("mousemove", onMove);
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
