"use client";

// Фоновая анимация hero: сетка золотых частиц, реагирующих на курсор.
// Canvas 2D — дешевле WebGL, на мобиле частиц меньше и они просто дрейфуют.

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/lib/hooks";

interface Particle {
  ox: number;
  oy: number;
  phase: number;
  speed: number;
}

export default function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let spacing = 60;
    let particles: Particle[] = [];
    let mx = -9999;
    let my = -9999;

    const build = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      spacing = w < 768 ? 92 : 62;
      particles = [];
      const cols = Math.ceil(w / spacing) + 2;
      const rows = Math.ceil(h / spacing) + 2;
      for (let i = 0; i < cols; i += 1) {
        for (let j = 0; j < rows; j += 1) {
          particles.push({
            ox: i * spacing,
            oy: j * spacing,
            phase: Math.random() * Math.PI * 2,
            speed: 0.4 + Math.random() * 0.6,
          });
        }
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mx = e.clientX - rect.left;
      my = e.clientY - rect.top;
    };
    const onMouseLeave = () => {
      mx = -9999;
      my = -9999;
    };

    const drawFrame = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      const time = t / 1000;

      // Призрачная сетка: тонкие линии к курсору
      ctx.strokeStyle = "rgba(232,193,90,0.05)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(mx, 0);
      ctx.lineTo(mx, h);
      ctx.moveTo(0, my);
      ctx.lineTo(w, my);
      ctx.stroke();

      for (const p of particles) {
        let x = p.ox + Math.sin(time * p.speed + p.phase) * 7;
        let y = p.oy + Math.cos(time * 0.7 * p.speed + p.phase) * 7;

        // Отталкивание от курсора
        const dx = x - mx;
        const dy = y - my;
        const dist = Math.hypot(dx, dy);
        const force = Math.max(0, 1 - dist / 170);
        if (force > 0 && dist > 0.001) {
          x += (dx / dist) * force * 26;
          y += (dy / dist) * force * 26;
        }

        const alpha = 0.14 + force * 0.55;
        const radius = 1 + force * 1.8;
        ctx.beginPath();
        ctx.fillStyle = `rgba(232,193,90,${alpha.toFixed(3)})`;
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Пульсирующее кольцо у курсора
      if (mx > 0) {
        const r = 26 + Math.sin(time * 2.4) * 6;
        ctx.beginPath();
        ctx.strokeStyle = "rgba(232,193,90,0.35)";
        ctx.lineWidth = 1;
        ctx.arc(mx, my, r, 0, Math.PI * 2);
        ctx.stroke();
      }
    };

    const loop = (t: number) => {
      drawFrame(t);
      raf = requestAnimationFrame(loop);
    };

    build();

    if (reduced) {
      // Статичный кадр без rAF
      drawFrame(0);
    } else {
      raf = requestAnimationFrame(loop);
      window.addEventListener("mousemove", onMouseMove, { passive: true });
      document.documentElement.addEventListener("mouseleave", onMouseLeave);
    }

    const onResize = () => {
      build();
      if (reduced) drawFrame(0);
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMouseMove);
      document.documentElement.removeEventListener("mouseleave", onMouseLeave);
      window.removeEventListener("resize", onResize);
    };
  }, [reduced]);

  return <canvas ref={canvasRef} aria-hidden className="absolute inset-0 h-full w-full" />;
}
