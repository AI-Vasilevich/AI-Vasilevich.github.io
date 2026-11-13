"use client";

// Декоративное окно терминала в hero: БЕЗ интерактива.
// Само проигрывает бут-сцену после прелоадера, затем включает тихий
// фоновый тикер. pointer-events-none — клики и скролл проходят мимо;
// aria-hidden — скринридеры пропускают. При reduced motion всё окно
// показывается мгновенно в финальном состоянии.

import { useEffect, useRef, useState } from "react";
import {
  TERMINAL_BOOT,
  TERMINAL_HINT,
  TERMINAL_IDLE,
  TERMINAL_TITLE,
  type TerminalLine,
} from "@/data/terminal";
import { useReducedMotion } from "@/lib/hooks";

type Tone = TerminalLine["kind"];

interface RenderedLine extends TerminalLine {
  id: number;
}

const toneClass: Record<Tone, string> = {
  cmd: "text-white/90",
  ok: "text-chrome/70",
  gold: "text-gradient-chrome font-semibold",
  dim: "text-white/40",
};

function LineRow({ line }: { line: RenderedLine }) {
  return (
    <p className={toneClass[line.kind]}>
      {line.kind === "cmd" && <span aria-hidden className="mr-2 text-chrome">$</span>}
      {line.kind === "ok" && <span aria-hidden className="mr-2 text-chrome">✓</span>}
      {line.text}
    </p>
  );
}

function PartialRow({ kind, text }: { kind: Tone; text: string }) {
  return (
    <p className={toneClass[kind]}>
      {kind === "cmd" && <span aria-hidden className="mr-2 text-chrome">$</span>}
      {kind === "ok" && <span aria-hidden className="mr-2 text-chrome">✓</span>}
      {text}
      <span aria-hidden className="type-caret ml-0.5 inline-block align-middle font-mono text-chrome">
        ▌
      </span>
    </p>
  );
}

export default function TerminalWindow({ start, className }: { start: boolean; className?: string }) {
  const [lines, setLines] = useState<RenderedLine[]>([]);
  const [partial, setPartial] = useState<{ kind: Tone; text: string } | null>(null);
  const [done, setDone] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  // Автоскролл вывода к низу (последняя строка всегда видна)
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTop = el.scrollHeight;
  }, [lines, partial, done]);

  // Сценарий: бут-сцена → тикер. Всё чистится на unmount.
  useEffect(() => {
    if (!start) return;

    // Reduced motion: сразу финальный кадр, без таймеров
    if (reduced) {
      const final = [...TERMINAL_BOOT, { kind: "dim" as const, text: TERMINAL_HINT }];
      setLines(final.map((l, i) => ({ ...l, id: i + 1 })));
      setDone(true);
      return;
    }

    let cancelled = false;
    let seq = 0;
    const timers: number[] = [];
    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        const id = window.setTimeout(resolve, ms);
        timers.push(id);
      });

    const push = (line: TerminalLine) => {
      seq += 1;
      setLines((prev) => [...prev.slice(-13), { ...line, id: seq }]);
    };

    const typeOut = async (line: TerminalLine): Promise<boolean> => {
      setPartial({ kind: line.kind, text: "" });
      const speed = line.kind === "cmd" ? 24 : 15;
      for (let i = 1; i <= line.text.length; i += 1) {
        if (cancelled) return false;
        setPartial({ kind: line.kind, text: line.text.slice(0, i) });
        await wait(speed);
      }
      if (cancelled) return false;
      setPartial(null);
      push(line);
      await wait(line.kind === "cmd" ? 430 : 200);
      return true;
    };

    const run = async () => {
      await wait(1200); // пауза после входных анимаций hero
      for (const line of TERMINAL_BOOT) {
        if (cancelled) return;
        const ok = await typeOut(line);
        if (!ok) return;
      }
      if (cancelled) return;
      setDone(true);

      // Тихий тикер: строка каждые ~7.5 с, буфер 14 строк
      let i = 0;
      while (!cancelled) {
        await wait(7500);
        if (cancelled) return;
        if (typeof document !== "undefined" && document.hidden) continue;
        push({ kind: "dim", text: TERMINAL_IDLE[i % TERMINAL_IDLE.length] });
        i += 1;
      }
    };
    void run();

    return () => {
      cancelled = true;
      timers.forEach((id) => window.clearTimeout(id));
      setPartial(null);
    };
  }, [start, reduced]);

  return (
    <div
      aria-hidden
      className={`pointer-events-none flex select-none flex-col overflow-hidden rounded-xl border border-white/12 bg-ink/75 shadow-[0_0_60px_-20px_rgba(200,204,212,0.2)] backdrop-blur-md ${className ?? ""}`}
    >
      {/* Тайтлбар */}
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-2 truncate font-mono text-[10px] tracking-[0.2em] text-white/45">
          {TERMINAL_TITLE}
        </span>
        <span className="ml-auto flex shrink-0 items-center gap-1.5 font-mono text-[9px] tracking-[0.15em] text-chrome/80">
          <span className="relative flex h-1.5 w-1.5">
            <span
              aria-hidden
              className="absolute inline-flex h-full w-full animate-ping rounded-full bg-chrome opacity-60 motion-reduce:animate-none"
            />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-chrome" />
          </span>
          ONLINE
        </span>
      </div>

      {/* Вывод */}
      <div
        ref={scrollRef}
        className="min-h-0 flex-1 overflow-y-auto px-4 py-3 font-mono text-[11px] leading-[1.75] [scrollbar-width:none] sm:text-xs [&::-webkit-scrollbar]:hidden"
      >
        {lines.map((line) => (
          <LineRow key={line.id} line={line} />
        ))}

        {partial && <PartialRow kind={partial.kind} text={partial.text} />}

        {/* Вечный промпт + тихая подпись — всегда внизу вывода */}
        {done && !partial && (
          <>
            <p className="text-white/70">
              <span aria-hidden className="mr-2 text-chrome">$</span>
              <span aria-hidden className="type-caret inline-block align-middle font-mono text-chrome">
                ▌
              </span>
            </p>
            <p className="mt-1 text-white/30">{TERMINAL_HINT}</p>
          </>
        )}
      </div>
    </div>
  );
}
