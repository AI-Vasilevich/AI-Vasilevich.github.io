"use client";

// Пасхалка: консоль браузера для тех, кто открывает DevTools.

import { useEffect } from "react";
import { CONTACTS } from "@/config/contacts";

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
      "   Даниил Васильевич — вайбкодер\n" +
      `   TG: ${CONTACTS.telegram.handle} · MAX: ${CONTACTS.max.handle}\n`;

    console.log(art, "color:#c8ccd4; font-family:monospace; font-size:12px; line-height:1.2;");
    console.log(
      `%cЕсли ты открыл консоль — значит, интересно, как это устроено. Я тоже так делаю. Напиши, обсудим стек. → ${CONTACTS.telegram.handle}`,
      "background:#050505; color:#f4f1ea; border:1px solid #c8ccd4; padding:8px 12px; font-size:12px;"
    );
  }, []);

  return null;
}
