"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";

/**
 * Общее состояние сайта:
 * - loaded       — прелоадер закончился (гейт для входных анимаций)
 * - world        — текущий «мир» фона: dark (чернила) | paper (бумага).
 *                  Пишет WorldBackground, читает Navbar (стекло шапки).
 * - scrollTo     — плавный скролл через Lenis (хэш или позиция)
 * - lockScroll   — для модальных окон
 */
type World = "dark" | "paper";

interface SiteState {
  loaded: boolean;
  world: World;
  markLoaded: () => void;
  setWorld: (world: World) => void;
  scrollTo: (target: string | number) => void;
  lockScroll: (lock: boolean) => void;
}

const SiteCtx = createContext<SiteState | null>(null);

export function useSite(): SiteState {
  const ctx = useContext(SiteCtx);
  if (!ctx) throw new Error("useSite() может вызываться только внутри <SiteProvider>");
  return ctx;
}

export function SiteProvider({ children }: { children: ReactNode }) {
  const [loaded, setLoaded] = useState(false);
  const [world, setWorldState] = useState<World>("dark");
  const loadedRef = useRef(false);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    // Во время прелоадера скролл заблокирован. ВАЖНО: эффекты React идут
    // «дети → родитель» — на кейсах AutoLoaded уже вызвал markLoaded() к этому
    // моменту, поэтому не стопим Lenis повторно (иначе скролл умрёт навсегда).
    if (!loadedRef.current) lenis.stop();

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const markLoaded = useCallback(() => {
    if (loadedRef.current) return;
    loadedRef.current = true;
    setLoaded(true);
    lenisRef.current?.start();
    // Пересчитать триггеры после снятия прелоадера.
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }, []);

  const scrollTo = useCallback((target: string | number) => {
    const lenis = lenisRef.current;
    const easing = (t: number) => 1 - Math.pow(1 - t, 4);
    if (lenis) {
      lenis.scrollTo(target as string, { duration: 1.5, easing, offset: 0 });
    } else if (typeof target === "string") {
      document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo({ top: target, behavior: "smooth" });
    }
  }, []);

  const setWorld = useCallback((w: World) => setWorldState(w), []);

  const lockScroll = useCallback((lock: boolean) => {
    if (lock) {
      lenisRef.current?.stop();
      document.documentElement.style.overflow = "hidden";
    } else {
      document.documentElement.style.overflow = "";
      // Не снимаем блокировку, пока не закончился прелоадер.
      if (loadedRef.current) lenisRef.current?.start();
    }
  }, []);

  return (
    <SiteCtx.Provider value={{ loaded, world, markLoaded, setWorld, scrollTo, lockScroll }}>
      {children}
    </SiteCtx.Provider>
  );
}
