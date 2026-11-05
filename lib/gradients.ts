// Генеративные градиенты для плейсхолдеров изображений (никаких рандомных фото).
// Стили тёмные, «дорогие» — золото, хром, винный, индиго и т.д.

export interface Gradient {
  bg: string;
  /** Подпись-акцент поверх плейсхолдера */
  tint: string;
}

export const GRADIENTS: Gradient[] = [
  {
    // 0 — золото на чёрном
    bg: "radial-gradient(120% 130% at 18% 115%, rgba(232,193,90,0.5) 0%, transparent 55%), linear-gradient(135deg, #0b0906 0%, #241a08 55%, #4a3410 100%)",
    tint: "rgba(232,193,90,0.16)",
  },
  {
    // 1 — хром / серебро
    bg: "radial-gradient(110% 120% at 85% 115%, rgba(200,204,212,0.35) 0%, transparent 55%), linear-gradient(135deg, #0a0b0d 0%, #1e232b 55%, #3a414d 100%)",
    tint: "rgba(200,204,212,0.12)",
  },
  {
    // 2 — винный
    bg: "radial-gradient(130% 120% at 70% 120%, rgba(158,42,42,0.5) 0%, transparent 60%), linear-gradient(135deg, #0d0505 0%, #2c0d0d 55%, #5c1616 100%)",
    tint: "rgba(220,90,90,0.12)",
  },
  {
    // 3 — индиго
    bg: "radial-gradient(120% 130% at 25% 120%, rgba(64,98,214,0.45) 0%, transparent 60%), linear-gradient(135deg, #06070d 0%, #101830 55%, #274079 100%)",
    tint: "rgba(110,140,255,0.12)",
  },
  {
    // 4 — нефть
    bg: "radial-gradient(130% 120% at 80% 115%, rgba(30,106,74,0.5) 0%, transparent 60%), linear-gradient(135deg, #041009 0%, #0d2f22 55%, #1d6a4a 100%)",
    tint: "rgba(70,190,130,0.12)",
  },
  {
    // 5 — аметист
    bg: "radial-gradient(130% 130% at 60% 120%, rgba(120,70,220,0.45) 0%, transparent 60%), linear-gradient(135deg, #0d0811 0%, #2a1440 55%, #50309a 100%)",
    tint: "rgba(170,120,255,0.12)",
  },
  {
    // 6 — янтарь
    bg: "radial-gradient(120% 130% at 15% 120%, rgba(200,140,40,0.5) 0%, transparent 60%), linear-gradient(135deg, #0d0b04 0%, #31260c 55%, #6b5112 100%)",
    tint: "rgba(240,180,70,0.14)",
  },
  {
    // 7 — бирюза
    bg: "radial-gradient(130% 120% at 75% 115%, rgba(34,150,170,0.45) 0%, transparent 60%), linear-gradient(135deg, #081012 0%, #12323c 55%, #1e6a7a 100%)",
    tint: "rgba(80,200,220,0.12)",
  },
];

export function gradientBg(index: number): string {
  return GRADIENTS[((index % GRADIENTS.length) + GRADIENTS.length) % GRADIENTS.length].bg;
}

export function gradientTint(index: number): string {
  return GRADIENTS[((index % GRADIENTS.length) + GRADIENTS.length) % GRADIENTS.length].tint;
}
