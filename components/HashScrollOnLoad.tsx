"use client";

// Возврат на главную с якорем (например, «Манифест» из хедера на странице
// кейса ведёт на /#about): когда прелоадер закончился — плавно доскроллить
// до секции из URL через Lenis. Без прелоадерного гейта скролл-plugin
// зашил бы позицию, потому что сразу после захода страница ещё заблокирована.

import { useEffect } from "react";
import { useSite } from "./site-context";

export default function HashScrollOnLoad() {
  const { loaded, scrollTo } = useSite();

  useEffect(() => {
    if (!loaded) return;
    const hash = window.location.hash;
    if (!hash || hash === "#top") return;
    scrollTo(hash);
  }, [loaded, scrollTo]);

  return null;
}
