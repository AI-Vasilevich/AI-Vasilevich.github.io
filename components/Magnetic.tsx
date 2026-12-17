"use client";

// Магнитный враппер: элемент тянется к курсору и отпрыгивает на выходе.

import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "@/lib/gsap";
import { usePointerFine } from "@/lib/hooks";

interface MagneticProps {
  children: ReactNode;
  /** 0..1 — насколько сильно тянется к курсору */
  strength?: number;
  className?: string;
}

export default function Magnetic({ children, strength = 0.35, className }: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const fine = usePointerFine();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!fine) return;

    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const relX = e.clientX - (r.left + r.width / 2);
      const relY = e.clientY - (r.top + r.height / 2);
      gsap.to(el, { x: relX * strength, y: relY * strength, duration: 0.5, ease: "power3.out", overwrite: "auto" });
    };
    const onLeave = () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1, 0.4)", overwrite: "auto" });
    };

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
      gsap.killTweensOf(el);
    };
  }, [fine, strength]);

  // Базовый inline-block не должен перебивать display-утилиты из className
  // (hidden md:inline-block и т.п.) — иначе скрытые на мобиле CTA вылезают.
  const hasDisplay = /(?:^|\s)(?:hidden|block|inline-block|inline|flex|inline-flex|grid|inline-grid|contents|table)(?=\s|$)/.test(
    className ?? ""
  );

  return (
    <div ref={ref} className={`${hasDisplay ? "" : "inline-block"} ${className ?? ""}`.trim()}>
      {children}
    </div>
  );
}
