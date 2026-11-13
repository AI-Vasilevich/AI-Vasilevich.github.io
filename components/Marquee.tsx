"use client";

// Бесконечная бегущая строка. Контент дублируется — CSS-анимация
// сдвигает половину ширины, цикл бесшовный.

interface MarqueeProps {
  items: string[];
  reverse?: boolean;
  /** Акцентная бегущая строка (главная под hero): solid ↔ outline */
  accent?: boolean;
  /** Второстепенная, тихая (технологии) */
  quiet?: boolean;
  className?: string;
}

function MarqueeRow({ items, accent, quiet }: Pick<MarqueeProps, "items" | "accent" | "quiet">) {
  return (
    <div
      aria-hidden
      className={`flex w-max shrink-0 items-center gap-10 pr-10 font-display font-extrabold uppercase tracking-wide sm:gap-14 sm:pr-14 ${
        accent ? "text-[clamp(1.1rem,2.6vw,2rem)] text-white" : "text-[clamp(0.7rem,1.4vw,0.95rem)] text-white/40"
      }`}
    >
      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-10 sm:gap-14">
          <span className={i % 2 === 1 && accent ? "text-stroke" : undefined}>{item}</span>
          <span
            className={`font-mono text-[0.55em] ${accent ? "text-chrome/60" : "text-chrome/35"}`}
          >
            {quiet ? "//" : "✦"}
          </span>
        </span>
      ))}
    </div>
  );
}

export default function Marquee({ items, reverse, accent, quiet, className }: MarqueeProps) {
  return (
    // mix-blend-difference: белое само становится чёрным на «бумажных»
    // мирах — строка читается на границе двух миров без дублирования стилей.
    <div className={`relative overflow-hidden mix-blend-difference ${className ?? ""}`}>
      <div className={`flex w-max ${reverse ? "animate-marquee-reverse" : "animate-marquee"}`}>
        {/* Два одинаковых блока = бесшовная петля */}
        <MarqueeRow items={items} accent={accent} quiet={quiet} />
        <MarqueeRow items={items} accent={accent} quiet={quiet} />
      </div>
    </div>
  );
}
