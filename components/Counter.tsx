"use client";

// Счётчик, оживающий при попадании во вьюпорт (GSAP ScrollTrigger).

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

interface CounterProps {
  value: number;
  suffix?: string;
  label: string;
}

export default function Counter({ value, suffix = "", label }: CounterProps) {
  const numRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = numRef.current;
    if (!el) return;
    const counter = { v: 0 };
    const ctx = gsap.context(() => {
      gsap.to(counter, {
        v: value,
        duration: 1.8,
        ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
        onUpdate: () => {
          el.textContent = String(Math.round(counter.v));
        },
      });
    });
    return () => ctx.revert();
  }, [value]);

  return (
    <div>
      <p className="font-display text-5xl font-black md:text-6xl">
        <span ref={numRef} className="text-white tabular-nums">
          0
          <span className="sr-only">{value}</span>
        </span>
        <span className="text-gradient-gold">{suffix}</span>
      </p>
      <p className="mt-3 font-mono text-[10px] leading-relaxed tracking-[0.18em] text-white/45 sm:text-[11px]">
        {label.toUpperCase()}
      </p>
    </div>
  );
}
