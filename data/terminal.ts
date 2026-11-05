// Декоративный терминал в hero: только данные для «сценического» показа.
// Никакого ввода — окно само проигрывает бут-сцену и тихий фоновый тикер.
// Контент правится здесь, без компонентов.

import { CONTACTS } from "@/config/contacts";

export interface TerminalLine {
  /** cmd — строка-команда с промптом $, ok — подтверждение ✓, gold — акцент, dim — тихий текст */
  kind: "cmd" | "ok" | "gold" | "dim";
  text: string;
}

export const TERMINAL_TITLE = "guest@timoshin: ~/vibe";

/** Сценарий, проигрываемый сразу после прелоадера */
export const TERMINAL_BOOT: TerminalLine[] = [
  { kind: "cmd", text: "npx vibe init --base university --ai boost" },
  { kind: "ok", text: "техническая база: СибГУТИ + Нетология … загружена" },
  { kind: "ok", text: "нейросети: реактивный двигатель … on" },
  { kind: "ok", text: "ручной контроль каждого слоя кода … активен" },
  { kind: "cmd", text: "vibe build --portfolio 2026" },
  { kind: "dim", text: "сайты: 4 · веб-приложения: 4 · приложения: 4 · автоматизация: 3 · боты: 3" },
  { kind: "cmd", text: "whoami" },
  { kind: "dim", text: "даниил тимошин · 22 · вайбкодер · отвечаю за результат лично" },
  { kind: "cmd", text: "formula" },
  { kind: "gold", text: "БАЗА + ИИ = РЕЗУЛЬТАТ  ·  а не просто ИИ" },
];

/** Тихие фоновые строки после бут-сцены (каждые ~7.5 с, циклично) */
export const TERMINAL_IDLE: string[] = [
  "✓ деплой вышел без ручных правок — как всегда",
  "✓ баг найден → фикс за вечер → поддержка не молчит",
  "✓ lighthouse: 98 · анимации: только transform/opacity",
  "✓ нейросеть предложила — инженер проверил и решил",
  `✓ telegram ждёт твой бриф → ${CONTACTS.telegram.handle}`,
  "✓ дедлайн: закрыт на 3 дня раньше срока",
  "✓ совещания: 0 · shipped: много",
];

/** Подпись под вечным промптом $ (не мешает, просто юмор-навигация) */
export const TERMINAL_HINT = "// скролль вниз — кейсы, услуги и отзывы ждут";
