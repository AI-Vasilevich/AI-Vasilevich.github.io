"use client";

// Гейт для страниц без прелоадера (кейсы /projects/*):
// SiteProvider держит Lenis в lenis.stop() до markLoaded(), а прелоадер
// есть только на главной → здесь снимаем блокировку сразу после монтирования.
// Побочно Navbar получает loaded=true и появляется штатно.

import { useEffect } from "react";
import { useSite } from "./site-context";

export default function AutoLoaded() {
  const { markLoaded } = useSite();

  useEffect(() => {
    markLoaded();
  }, [markLoaded]);

  return null;
}
