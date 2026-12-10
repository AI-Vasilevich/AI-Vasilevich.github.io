"use client";

// Возврат на главную с якорем (например, «Манифест» из хедера на странице
// кейса ведёт на /#about): когда прелоадер закончился — плавно доскроллить
// до секции из URL через Lenis. Без прелоадерного гейта скролл-plugin
// зашил бы позицию, потому что сразу после захода страница ещё заблокирована.

import { useEffect, useRef } from "react";
import { useSite } from "./site-context";
import { CASE_RETURN_SCROLL_KEY } from "@/lib/case-navigation";

export default function HashScrollOnLoad() {
  const { loaded, scrollTo } = useSite();
  const handledRef = useRef(false);

  useEffect(() => {
    if (!loaded || handledRef.current) return;
    handledRef.current = true;

    // Возврат с кейса: URL мог сохранить старый якорь (#about), но
    // пользователь должен остаться на том же месте в примерах решений.
    const saved = sessionStorage.getItem(CASE_RETURN_SCROLL_KEY);
    if (saved !== null) {
      sessionStorage.removeItem(CASE_RETURN_SCROLL_KEY);
      const y = Number(saved);
      if (Number.isFinite(y) && y >= 0) {
        // ScrollTrigger.refresh() после markLoaded() кратковременно
        // переставляет скролл; возвращаем позицию следующим кадром.
        const raf = requestAnimationFrame(() => window.scrollTo(0, y));
        return () => cancelAnimationFrame(raf);
      }
    }

    const hash = window.location.hash;
    if (!hash || hash === "#top") return;
    scrollTo(hash);
  }, [loaded, scrollTo]);

  return null;
}
