"use client";

// Переключатель миров. Визуального слоя больше нет: каждая секция с
// data-world="paper" красит свой фон сама (.world-paper → background),
// поэтому контент всегда лежит на правильном цвете — жёсткий редакционный
// срез на границе миров, без кроссфейда и «призраков».
// Компонент управляет только фиксированными элементами: когда бумажная
// секция пересекает верхнюю «навбарную полосу» вьюпорта (шапка + её
// стекло), html получает data-world="paper" и React-контекст world —
// навбар перекрашивается ровно в тот момент, когда бумага доходит до него.
// При уходе со страницы мир сбрасывается в «чернила».

import { useCallback, useEffect } from "react";
import { ScrollTrigger } from "@/lib/gsap";
import { useSite } from "./site-context";

/** Высота навбарной полосы: h-16 (64px) мобайл / h-20 (80px) десктоп + запас */
const NAV_BAND_PX = 104;

export default function WorldBackground() {
  const { setWorld } = useSite();

  // Стабильный колбэк: контекст-сеттер не должен пересоздавать триггеры
  const stableSetWorld = useCallback(
    (paper: boolean) => {
      document.documentElement.dataset.world = paper ? "paper" : "dark";
      setWorld(paper ? "paper" : "dark");
    },
    [setWorld]
  );

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-world='paper']"));

    let triggers: ScrollTrigger[] = [];
    const recount = () => stableSetWorld(triggers.some((t) => t.isActive));

    if (sections.length) {
      triggers = sections.map((section) =>
        ScrollTrigger.create({
          trigger: section,
          // Мир = «бумага», пока бумажная секция касается навбарной полосы
          start: `top ${NAV_BAND_PX}px`,
          end: `bottom ${NAV_BAND_PX}px`,
          onToggle: recount,
        })
      );
      recount();
    }

    return () => {
      triggers.forEach((t) => t.kill());
      // Уход со страницы: вернуть чернильный мир фиксированным элементам
      document.documentElement.dataset.world = "dark";
    };
  }, [stableSetWorld]);

  return null;
}
