"use client";

// Нейтральное белое свечение, следующее за курсором. Живёт ПОД фоны
// секций (z-[-2]): в тёмном мире светится над чернилами html (тёмные
// секции прозрачны), в бумажном — гаснет сам (секции красят фон непрозрачно).
// Текст не трогает никогда: он всегда рисуется выше. mix-blend-screen —
// «свет» не мутит цвета.

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { usePointerFine } from "@/lib/hooks";

export default function AmbientGlow() {
  const ref = useRef<HTMLDivElement>(null);
  const fine = usePointerFine();

  useEffect(() => {
    if (!fine) return;
    const el = ref.current;
    if (!el) return;

    let raf = 0;
    let running = false;
    let tx = window.innerWidth / 2;
    let ty = window.innerHeight / 2;
    let x = tx;
    let y = ty;

    const onMove = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!running) {
        running = true;
        raf = requestAnimationFrame(loop);
      }
    };

    const loop = () => {
      x += (tx - x) * 0.07; // мягкая инерция «света»
      y += (ty - y) * 0.07;
      gsap.set(el, { x, y });
      // Догнали курсор — останавливаемся до следующего движения.
      if (Math.abs(tx - x) < 0.08 && Math.abs(ty - y) < 0.08) {
        running = false;
        return;
      }
      raf = requestAnimationFrame(loop);
    };

    gsap.set(el, { x, y, opacity: 1 });
    window.addEventListener("mousemove", onMove, { passive: true });

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [fine]);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[-2] hidden h-[42rem] w-[42rem] rounded-full will-change-transform sm:block"
      style={{
        marginLeft: "-21rem",
        marginTop: "-21rem",
        backgroundImage:
          "radial-gradient(circle, rgba(255,255,255,0.085) 0%, rgba(255,255,255,0.035) 38%, transparent 72%)",
        mixBlendMode: "screen",
      }}
    />
  );
}
