"use client";

// Пасхалка: консоль браузера для тех, кто открывает DevTools.

import { useEffect } from "react";

export default function ConsoleEasterEgg() {
  useEffect(() => {
    const art =
      "%c\n" +
      "   ██╗  ██╗ █████╗ ██╗   ██╗████████╗\n" +
      "   ██║ ██║██╔══██╗██║   ██║╚══██╔══╝\n" +
      "   █████╔╝███████║██║   ██║   ██║   \n" +
      "   ██╔═██╗██╔══██║╚██╗ ██╔╝   ██║   \n" +
      "   ██║  ██║██║  ██║ ╚████╔╝    ██║   \n" +
      "   ╚═╝  ╚═╝╚═╝  ╚═╝  ╚═══╝     ╚═╝   \n" +
      "   БАЗА + ИИ = РЕЗУЛЬТАТ\n" +
      "   Даниил Тимошин — вайбкодер\n" +
      "   TG: @PLACEHOLDER · MAX: PLACEHOLDER\n";

    console.log(art, "color:#e8c15a; font-family:monospace; font-size:12px; line-height:1.2;");
    console.log(
      "%cЕсли ты открыл консоль — значит, интересно, как это устроено. Я тоже так делаю. Напиши, обсудим стек. → @PLACEHOLDER",
      "background:#050505; color:#f4f1ea; border:1px solid #e8c15a; padding:8px 12px; font-size:12px;"
    );
  }, []);

  return null;
}
