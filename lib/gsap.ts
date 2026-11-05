"use client";

// Единая точка регистрации GSAP-плагинов (только на клиенте).
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
  // Не дёргать ScrollTrigger при коллапсе мобильной адресной строки.
  ScrollTrigger.config({ ignoreMobileResize: true });
}

export { gsap, ScrollTrigger };
