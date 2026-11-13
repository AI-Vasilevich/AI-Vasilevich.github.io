"use client";

// Посимвольная разбивка текста. Символы — .split-char, анимируются
// любым твинсом (в Hero; в других местах строка появляется целиком).
// Важно: градиент вешается на каждый символ (gradient), а не на
// обёртку — background-clip:text ломается, когда внутри обёртки есть
// элементы с трансформами (рисует сплошную серебристую плашку вместо букв).
// Для скринридеров: aria-label на контейнере, сами символы скрыты.

import type { CSSProperties } from "react";

interface SplitCharsProps {
  text: string;
  className?: string;
  /** серебристый градиент на каждом символе (см. комментарий выше) */
  gradient?: boolean;
}

export function SplitChars({ text, className, gradient }: SplitCharsProps) {
  return (
    <span className={className} aria-label={text}>
      {text.split("").map((ch, i) =>
        ch === " " ? (
          <span key={i} aria-hidden className="inline-block w-[0.28em]" />
        ) : (
          <span key={i} aria-hidden className="inline-block overflow-hidden align-bottom">
            <span
              className={
                gradient ? "split-char text-gradient-chrome inline-block" : "split-char inline-block"
              }
            >
              {ch}
            </span>
          </span>
        )
      )}
    </span>
  );
}

/** Возвращает CSS-переменную для задержки i-го символа */
export function charDelay(index: number, step = 0.03, base = 0): CSSProperties {
  return { ["--char-delay" as keyof CSSProperties]: `${(base + index * step).toFixed(3)}s` } as CSSProperties;
}
