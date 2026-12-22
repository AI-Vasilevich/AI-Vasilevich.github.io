// Миниатюры кейсов: настоящие мини-сцены, умещённые в карточку.
// «Сайты под ключ» — мини-лендинги с реальным текстом, навигацией, ценами,
// секциями и футером (кегль ~4–6px); страница выше окна и плавно
// прокручивается ключом mini-scroll — выглядит как живая запись скролла.
// Веб-приложения (APP_MODES) — статичный кадр интерфейса + сценарная
// петля работы приложения (mini-fly-x: таск летит по канбану;
// mini-draw: линия графика дорисовывается; mini-fly-y: строка заказа
// влетает в ленту; mini-scan: луч скана ISBN; mini-fly-shelf: обложка
// влетает на полку; mini-pop: тост; mini-stage-1..4: лампы этапов
// пайплайна; mini-log: лог-строка; mini-msg: сводка в Telegram;
// mini-bubble/mini-deal/mini-reply: чат ↔ сделка PipeConnect;
// mini-src-1..3: обход источников; mini-price: вспышка дельты;
// mini-tap/mini-msg2/mini-event: wizard записи BeautyDesk;
// mini-bar/mini-verdict/mini-win: штаб рассылок SalesPulse;
// mini-ask/mini-hit/mini-rag/mini-conf/mini-ticket: RAG SupportMind) без скролла.
// Страница сцены выше окна (~190%) и плавно прокручивается ключом
// mini-scroll — выглядит как живая запись скролла сайта.
// Анимации только transform/opacity, стартует IntersectionObserver-ом
// (класс is-visible), вне экрана — пауза; reduced motion — статика.
// Фото почти нет: NOVA показывает реальные снимки меню
// (/works/nova-coffee/img/thumbs — лёгкие 480px-копии для миниатюр),
// остальное — многослойные градиенты и фигуры.

import { useEffect, useRef, type ComponentType, type CSSProperties, type ReactNode } from "react";
import { gradientBg } from "@/lib/gradients";
import { assetPath } from "@/lib/base-path";

/* ───────────── NOVA Coffee — светлая витрина кофейни ───────────── */

function NovaScene() {
  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#f7f1e8] text-[#2b1c10]">
      {/* Навигация */}
      <div className="flex items-center justify-between px-[4%] pt-[3%]">
        <span className="font-display text-[5.5px] font-extrabold tracking-[0.12em]">NOVA COFFEE</span>
        <div className="flex items-center gap-1.5 text-[4.5px] text-[#6b5236]">
          <span>Меню</span>
          <span>Кофейни</span>
          <span>О нас</span>
          <span className="rounded-full bg-[#2b1c10] px-1.5 py-[2px] font-semibold text-[#f7f1e8]">Забронировать</span>
        </div>
      </div>

      {/* Хиро: реплика реального первого экрана — текст, кнопки, чипы и чашка с паром */}
      <div className="relative flex items-center justify-between gap-[3%] px-[4%]">
        <div className="min-w-0 flex-1">
          <p className="font-mono text-[4px] uppercase tracking-[0.3em] text-[#a06b34]">
            сеть кофеен · новосибирск
          </p>
          <h2 className="mt-1 font-display text-[10px] font-extrabold leading-[1.06]">
            Кофе,
            <br />
            вокруг которого собираются люди
          </h2>
          <p className="mt-1.5 max-w-[46ch] text-[4.5px] leading-[1.75] text-[#5c4426]/85">
            Зерно из Эфиопии и Колумбии, обжарка по средам, 12 точек в городе. Заходим за чашкой — остаёмся дольше.
          </p>
          <div className="mt-2 flex gap-1.5">
            <span className="rounded-full bg-[#2b1c10] px-2 py-[3px] text-[4.5px] font-semibold text-[#f7f1e8]">
              Забронировать столик
            </span>
            <span className="rounded-full border border-[#2b1c10]/20 px-2 py-[3px] text-[4.5px] font-semibold text-[#2b1c10]/80">
              Смотреть меню
            </span>
          </div>
          <ul className="mt-2 flex gap-1">
            <li className="flex items-center gap-[3px] rounded-full border border-[#2b1c10]/15 bg-white/55 px-1.5 py-[2px] font-mono text-[4px] tracking-[0.06em] text-[#2b1c10]/75">
              <span className="mini-blink block h-[3px] w-[3px] rounded-full bg-[#3f8c4f]" />
              открыто до 23:00
            </li>
            <li className="rounded-full border border-[#2b1c10]/15 bg-white/55 px-1.5 py-[2px] font-mono text-[4px] tracking-[0.06em] text-[#2b1c10]/75">
              обжарка по средам
            </li>
            <li className="rounded-full border border-[#2b1c10]/15 bg-white/55 px-1.5 py-[2px] font-mono text-[4px] tracking-[0.06em] text-[#2b1c10]/75">
              12 точек
            </li>
          </ul>
        </div>

        {/* Правая колонка: свечение, чашка (реплика SVG демо) и плавающие теги */}
        <div className="relative w-[30%] shrink-0">
          <span className="absolute inset-[-12%] rounded-full bg-[radial-gradient(closest-side,rgba(201,138,62,0.26),rgba(201,138,62,0.08)_58%,transparent_76%)]" />
          <svg className="relative h-auto w-full" viewBox="0 0 420 470" aria-hidden="true">
            <defs>
              <linearGradient id="miniCoffeeGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#8a5a2e" />
                <stop offset="1" stopColor="#3c2513" />
              </linearGradient>
            </defs>

            {/* Тень */}
            <ellipse cx="210" cy="425" rx="150" ry="22" fill="rgba(43,28,16,.14)" />

            {/* Пар: три струи (без SVG-фильтра — экономно в кегле 4px) */}
            <g fill="none" stroke="rgba(138,90,46,.55)" strokeWidth="7" strokeLinecap="round">
              <path className="mini-steam" style={{ animationDelay: "0.2s" }} d="M150 218 C138 180 172 150 156 108 C146 82 164 62 152 28" />
              <path className="mini-steam" style={{ animationDelay: "1.4s" }} d="M212 210 C200 172 236 140 218 96 C208 68 228 46 214 12" />
              <path className="mini-steam" style={{ animationDelay: "2.5s" }} d="M276 218 C266 184 298 154 282 112 C272 86 290 64 278 32" />
            </g>

            {/* Блюдце */}
            <ellipse cx="210" cy="398" rx="152" ry="30" fill="#efe4d3" stroke="rgba(43,28,16,.2)" strokeWidth="2" />

            {/* Ручка */}
            <path d="M312 268 C358 266 360 330 306 330" fill="none" stroke="rgba(43,28,16,.18)" strokeWidth="21" strokeLinecap="round" />
            <path d="M312 268 C358 266 360 330 306 330" fill="none" stroke="#ffffff" strokeWidth="15" strokeLinecap="round" />

            {/* Чаша */}
            <path d="M108 246 L312 246 C312 246 306 388 210 388 C114 388 108 246 108 246 Z" fill="#ffffff" stroke="rgba(43,28,16,.14)" strokeWidth="2" />

            {/* Кофе: волна по верхней поверхности + блик */}
            <ellipse cx="210" cy="246" rx="102" ry="20" fill="#ffffff" stroke="rgba(43,28,16,.14)" strokeWidth="2" />
            <ellipse cx="210" cy="246" rx="88" ry="14" fill="url(#miniCoffeeGrad)" />
            <ellipse cx="182" cy="242" rx="26" ry="5" fill="rgba(255,255,255,.35)" />

            {/* Зёрна рядом */}
            <g transform="translate(58 318) rotate(-18)">
              <ellipse cx="0" cy="0" rx="19" ry="12" fill="#8a5a2e" />
              <path d="M-16 0 Q0 8 16 0" fill="none" stroke="#2b1c10" strokeWidth="2.6" strokeLinecap="round" />
            </g>
            <g transform="translate(362 356) rotate(24)">
              <ellipse cx="0" cy="0" rx="16" ry="10" fill="#c98a3e" />
              <path d="M-13 0 Q0 7 13 0" fill="none" stroke="#2b1c10" strokeWidth="2.4" strokeLinecap="round" />
            </g>
          </svg>

          {/* Плавающие теги, как в демо */}
          <span className="absolute bottom-[2%] left-0 whitespace-nowrap rounded-full bg-white px-1.5 py-[2px] text-[3.5px] font-semibold text-[#2b1c10]/80 shadow-[0_1px_4px_rgba(43,28,16,0.14)]">
            +62 °C — та самая температура объятий
          </span>
          <span className="absolute right-0 top-[3%] whitespace-nowrap rounded-full bg-white px-1.5 py-[2px] text-[3.5px] font-semibold text-[#2b1c10]/80 shadow-[0_1px_4px_rgba(43,28,16,0.14)]">
            обжарка по средам
          </span>

          {/* Подсказка прокрутки внизу хиро — как в демо */}
          <span className="absolute -bottom-1 left-1/2 flex -translate-x-1/2 flex-col items-center gap-[2px] font-mono text-[3.5px] uppercase tracking-[0.3em] text-[#8a5a2e]">
            листай
            <i className="block h-2 w-px bg-[#8a5a2e]" />
          </span>
        </div>
      </div>

      {/* Бегущая строка */}
      <div className="overflow-hidden border-y border-[#2b1c10]/10 bg-white/40 py-[3px]">
        <div className="animate-marquee flex w-max">
          {["обжарка по средам", "зерно из Эфиопии и Колумбии", "12 точек в городе", "круассаны печём на месте", "каждый пятый кофе — по фирменному рецепту", "обжарка по средам", "зерно из Эфиопии и Колумбии", "12 точек в городе", "круассаны печём на месте", "каждый пятый кофе — по фирменному рецепту"].map(
            (t, i) => (
              <span key={`${i}-${t}`} className="whitespace-nowrap font-display text-[4px] font-semibold uppercase tracking-[0.14em] text-[#2b1c10]/55">
                {t}
                <i className="px-[5px] not-italic text-[#c98a3e]">✦</i>
              </span>
            ),
          )}
        </div>
      </div>

      {/* Меню и цены: лейбл + заголовок с подсветкой + фильтры + реальные 6 карточек с фото */}
      <div className="mx-[4%]">
        <p className="font-mono text-[3.5px] font-medium uppercase tracking-[0.32em] text-[#8a5a2e]">
          — меню и цены
        </p>
        <div className="mt-[2px] flex items-end justify-between gap-[3%]">
          <h3 className="font-display text-[7px] font-extrabold leading-[1.12]">
            Что берут <span className="text-[#c98a3e]">чаще всего</span>
          </h3>
          <div className="flex gap-1">
            <span className="rounded-full bg-[#2b1c10] px-1.5 py-[2px] font-mono text-[3.5px] font-medium tracking-[0.06em] text-[#f7f1e8]">
              Все · 6
            </span>
            <span className="rounded-full border border-[#2b1c10]/25 px-1.5 py-[2px] font-mono text-[3.5px] text-[#2b1c10]/70">
              Кофе · 4
            </span>
            <span className="rounded-full border border-[#2b1c10]/25 px-1.5 py-[2px] font-mono text-[3.5px] text-[#2b1c10]/70">
              Десерты · 2
            </span>
          </div>
        </div>
        <div className="mt-1.5 grid grid-cols-3 gap-1.5">
          {[
            { n: "Эспрессо", d: "Двойной шот из свежего обжара Эфиопии · 40 мл", p: "120 ₽", img: "/works/nova-coffee/img/thumbs/menu-espresso.jpg" },
            { n: "Капучино", d: "Микропенка, корица сверху · 250 мл", p: "180 ₽", img: "/works/nova-coffee/img/thumbs/menu-cappuccino.jpg" },
            { n: "Раф ореховый", d: "Фундучная паста, ваниль, плотное молоко · 300 мл", p: "210 ₽", img: "/works/nova-coffee/img/thumbs/menu-raf.jpg" },
            { n: "Кольд-брю", d: "18 часов холодной экстракции, лёд · 300 мл", p: "190 ₽", img: "/works/nova-coffee/img/thumbs/menu-coldbrew.jpg" },
            { n: "Круассан", d: "Слоёный, с хрустом — печём каждое утро · 1 шт", p: "150 ₽", img: "/works/nova-coffee/img/thumbs/menu-croissant.jpg" },
            { n: "Чизкейк карамельный", d: "Сливочный, с домашним топпингом · 120 г", p: "260 ₽", img: "/works/nova-coffee/img/thumbs/menu-cheesecake.jpg" },
          ].map((it) => (
            <div
              key={it.n}
              className="flex flex-col overflow-hidden rounded-md border border-[#2b1c10]/10 bg-white shadow-[0_2px_6px_rgba(43,28,16,0.07)]"
            >
              <img src={assetPath(it.img)} alt="" loading="lazy" decoding="async" className="h-7 w-full shrink-0 object-cover" />
              <div className="flex min-h-0 flex-1 flex-col px-1.5 pt-[2px] pb-1">
                <span className="font-display text-[4.5px] font-bold leading-[1.15]">{it.n}</span>
                <span className="mt-[1px] text-[3.5px] leading-[1.4] text-[#5c4426]/80">{it.d}</span>
                <span className="mt-auto flex items-center justify-between pt-[2px]">
                  <span className="font-mono text-[4.5px] font-semibold text-[#8a5a2e]">{it.p}</span>
                  <span className="text-[3.5px] font-semibold text-[#2b1c10]/80">
                    В бронь <span className="text-[#c98a3e]">→</span>
                  </span>
                </span>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-1.5 text-center font-mono text-[3.5px] leading-[1.5] text-[#5c4426]/70">
          Цены за порцию. Завтраки — по будням с 08:00 до 12:00: любой кофе + круассан
          <span className="font-semibold text-[#2b1c10]/85"> за 220 ₽</span>.
        </p>
      </div>

      {/* О нас: текст-повод + статистика */}
      <div className="mx-[4%] grid grid-cols-[1.35fr_1fr] items-start gap-[4%]">
        <div>
          <p className="font-mono text-[3.5px] font-medium uppercase tracking-[0.32em] text-[#8a5a2e]">
            — о нас
          </p>
          <h3 className="mt-[2px] font-display text-[6.5px] font-extrabold leading-[1.15]">
            Кофте нужен повод. <span className="text-[#c98a3e]">Мы и есть этот&nbsp;повод.</span>
          </h3>
          <p className="mt-[2px] text-[3.5px] leading-[1.6] text-[#5c4426]/85">
            Мы обжариваем зерно по средам и сортируем его руками — домой уходит то, что прошли бы сами. 12 точек — это 12 комнат, где можно выдохнуть.
          </p>
          <p className="mt-[2px] text-[3.5px] leading-[1.6] text-[#5c4426]/85">
            Постоянных гостей знаем по именам — у некоторых есть своя чашка на полке за стойкой. Приходите проверить.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-1">
          {[
            { v: "12", l: "точек в городе" },
            { v: "480", l: "чашек в день" },
            { v: "3", l: "страны зерна" },
            { v: "92", em: "%", l: "возвращаются" },
          ].map((st) => (
            <div
              key={st.l}
              className="flex flex-col items-center justify-center rounded-md border border-[#2b1c10]/10 bg-white py-[3px] text-center shadow-[0_1px_4px_rgba(43,28,16,0.08)]"
            >
              <span className="font-display text-[6px] font-extrabold leading-none text-[#2b1c10]">
                {st.v}
                {st.em ? <i className="font-mono text-[4px] not-italic text-[#c98a3e]">{st.em}</i> : null}
              </span>
              <span className="mt-[2px] font-mono text-[3px] uppercase tracking-[0.14em] text-[#5c4426]/70">
                {st.l}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Кофейни: заголовок + псевдо-карта маршрута + четыре реальные точки */}
      <div className="mx-[4%]">
        <div className="flex items-end justify-between gap-[3%]">
          <div>
            <p className="font-mono text-[3.5px] font-medium uppercase tracking-[0.32em] text-[#8a5a2e]">
              — кофейни
            </p>
            <h3 className="mt-[2px] font-display text-[7px] font-extrabold leading-[1.12]">
              Где налить <span className="text-[#c98a3e]">чашку</span>
            </h3>
          </div>
          <span className="max-w-[32%] text-right font-mono text-[3.5px] leading-[1.5] text-[#5c4426]/70">
            12 точек в городе — вот четыре, где уютнее всего
          </span>
        </div>

        <div className="relative mt-2 h-5">
          <span className="absolute top-[38%] block h-px w-full border-t-2 border-dashed border-[#2b1c10]/25" />
          {[
            { s: "Горького, 78", l: 10 },
            { s: "Ватутина, 107", l: 36 },
            { s: "Ленина, 12", l: 64 },
            { s: "Гоголя, 203", l: 90 },
          ].map((pt, i) => (
            <span key={pt.s} className="absolute top-0 flex -translate-x-1/2 flex-col items-center gap-[2px]" style={{ left: `${pt.l}%` }}>
              <span
                className="mini-pulse block h-1.5 w-1.5 rounded-full bg-[#c98a3e] shadow-[0_0_0_2px_rgba(201,138,62,0.25)]"
                style={{ animationDelay: `${i * 0.5}s` }}
              />
              <span className="whitespace-nowrap font-mono text-[3.5px] text-[#5c4426]">{pt.s}</span>
            </span>
          ))}
        </div>

        <div className="mt-1.5 grid grid-cols-2 gap-1.5">
          {[
            { num: "01", name: "Горького, 78", meta: "м. Гагаринская · 08:00–23:00", d: "Флагман и обжарочный цех. По средам здесь пахнет так, что прохожие сбавляют шаг." },
            { num: "02", name: "Ленина, 12", meta: "м. Красный проспект · 08:00–23:00", d: "Окна на Красный проспект и лучшая стойка для коротких разговоров перед делом." },
            { num: "03", name: "Ватутина, 107", meta: "м. Площадь Маркса · 08:00–23:00", d: "Самая большая точка: 60 мест, тихие углы и розетки у каждого столика." },
            { num: "04", name: "Гоголя, 203", meta: "м. Берёзовая роща · 08:00–23:00", d: "Тихий лофт с книжной полкой: кто-то читает, кто-то работает, все — на второй чашке." },
          ].map((lo) => (
            <div key={lo.num} className="rounded-md border border-[#2b1c10]/10 bg-white px-1.5 py-1 shadow-[0_2px_6px_rgba(43,28,16,0.07)]">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[4px] font-semibold text-[#8a5a2e]">{lo.num}</span>
                <span className="flex items-center gap-[2px] rounded-full border border-[#2b1c10]/10 bg-[#f7f1e8] px-1 py-[1px] font-mono text-[3px] text-[#5c4426]">
                  <span className="mini-blink block h-[3px] w-[3px] rounded-full bg-[#3e9b5f]" />
                  открыто до 23:00
                </span>
              </div>
              <p className="mt-[2px] font-display text-[5px] font-bold leading-[1.1]">{lo.name}</p>
              <p className="mt-[1px] font-mono text-[3px] text-[#8a5a2e]">{lo.meta}</p>
              <p className="mt-[2px] text-[3.5px] leading-[1.45] text-[#5c4426]/85">{lo.d}</p>
              <span className="mt-[3px] inline-flex items-center rounded-full border border-[#2b1c10]/25 px-1.5 py-[1.5px] text-[3.5px] font-semibold text-[#2b1c10]/80">
                Забронировать здесь
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* CTA: тёмная плита с золотыми пятнами и зёрнами */}
      <div className="relative mx-[4%] overflow-hidden rounded-lg bg-[#2b1c10] px-[6%] py-[4%] text-center text-[#f7f1e8] shadow-[0_8px_24px_rgba(31,19,9,0.5)]">
        <span className="absolute inset-0 bg-[radial-gradient(44%_60%_at_18%_12%,rgba(201,138,62,0.22),transparent_70%),radial-gradient(50%_60%_at_86%_92%,rgba(138,90,46,0.28),transparent_70%)]" />
        <span className="absolute left-[7%] top-[20%] block h-2 w-[5px] rotate-[24deg] rounded-full bg-[#8a5a2e]" />
        <span className="absolute bottom-[18%] right-[9%] block h-2 w-[5px] -rotate-[30deg] rounded-full bg-[#8a5a2e]" />
        <p className="font-mono text-[3.5px] font-medium uppercase tracking-[0.32em] text-[#e0b56a]">
          столик за тобой
        </p>
        <h3 className="mt-[2px] font-display text-[7.5px] font-extrabold leading-[1.08]">
          Оставим свободное кресло?
        </h3>
        <p className="mt-[2px] text-[3.5px] leading-[1.5] text-[#f7f1e8]/70">
          Бронь занимает тридцать секунд. Остальное решит аромат.
        </p>
        <span className="mt-1.5 inline-flex rounded-full bg-[#c98a3e] px-2 py-[3px] text-[4.5px] font-bold text-[#2b1c10]">
          Забронировать столик
        </span>
      </div>

      {/* Футер: тёмный плита-подвал с брендом, навигацией и контактами */}
      <div className="bg-[#1f1309] px-[4%] pb-[2%] pt-[3%] text-[#f7f1e8]">
        <div className="grid grid-cols-[1.1fr_auto_1fr] items-start gap-[5%]">
          <div>
            <p className="font-display text-[5.5px] font-black tracking-[0.06em]">
              NOVA <em className="not-italic font-semibold text-[#c98a3e]">COFFEE</em>
            </p>
            <p className="mt-[2px] max-w-[26ch] text-[3.5px] leading-[1.6] text-[#f7f1e8]/55">
              Кофе, вокруг которого собираются люди
            </p>
          </div>
          <div className="flex flex-col gap-[3px] font-mono text-[3.5px] uppercase tracking-[0.14em] text-[#f7f1e8]/60">
            <span>Меню</span>
            <span>О нас</span>
            <span>Кофейни</span>
          </div>
          <div className="justify-self-end text-right">
            <p className="font-mono text-[4px] font-semibold text-[#f7f1e8]/85">+7 (383) 200-00-12</p>
            <p className="mt-[1px] font-mono text-[3.5px] text-[#f7f1e8]/60">privet@novacoffee.ru</p>
            <p className="mt-[1px] font-mono text-[3px] text-[#f7f1e8]/45">Новосибирск, Горького, 78 — центральная</p>
            <span className="mt-[3px] flex justify-end gap-1">
              <span className="block h-2 w-2 rounded-full bg-white/20 text-center font-mono text-[3px] leading-2 text-[#f7f1e8]/80">TG</span>
              <span className="block h-2 w-2 rounded-full bg-white/20 text-center font-mono text-[3px] leading-2 text-[#f7f1e8]/80">VK</span>
            </span>
          </div>
        </div>
        <div className="mt-2 flex items-center justify-between border-t border-[#f7f1e8]/10 pt-[4px] font-mono text-[3px] text-[#f7f1e8]/40">
          <span>© 2026 NOVA Coffee · работать и обжаривать — с 2015 года</span>
          <span>
            Доставка <i className="px-[4px] not-italic text-[#f7f1e8]/25">·</i> Партнёрам
          </span>
        </div>
      </div>
    </div>
  );
}

/* ───────────── Siberia Legal — тёмный премиум юрфирмы ───────────── */

function LegalScene() {
  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#0e0d0b] text-[#efe9db]">
      {/* Навигация */}
      <div className="flex items-center justify-between px-[4%] pt-[3%]">
        <span className="font-display text-[5.5px] font-bold tracking-[0.14em] text-white">
          SIBERIA <i className="not-italic text-[#c9a35c]">LEGAL</i>
        </span>
        <div className="flex items-center gap-1.5 text-[4.5px] text-[#efe9db]/60">
          <span>Практики</span>
          <span>Кейсы</span>
          <span>О фирме</span>
          <span>Команда</span>
          <span className="rounded-full bg-gradient-to-br from-[#e2c286] to-[#9a7748] px-1.5 py-[2px] font-semibold text-[#16120a]">
            Консультация
          </span>
        </div>
      </div>

      {/* Хиро: реплика реального первого экрана — заголовок с золотым курсивом, кнопки, чипы и карточка Фемиды */}
      <div className="flex items-center justify-between gap-[3%] px-[4%]">
        <div className="min-w-0 flex-1">
          <p className="font-mono text-[4px] uppercase tracking-[0.3em] text-[#c9a35c]">
            юридическая фирма · новосибирск
          </p>
          <h2 className="mt-1 font-display text-[9.5px] font-bold leading-[1.08] text-white">
            Спор выигрывают <i className="text-[#e2c286]">заранее</i>,
            <br />
            мы включаемся до него
          </h2>
          <p className="mt-[3px] max-w-[46ch] text-[4px] leading-[1.6] text-[#efe9db]/60">
            Арбитраж, корпоративные конфликты, банкротство и налоги. 300+ выигранных
            дел за 15 лет — и ни одного потерянного срока.
          </p>
          <div className="mt-[5px] flex gap-1.5">
            <span className="rounded-full bg-gradient-to-br from-[#e2c286] to-[#9a7748] px-2 py-[3px] font-mono text-[4px] font-semibold tracking-[0.08em] text-[#16120a]">
              Бесплатная консультация
            </span>
            <span className="rounded-full border border-[#efe9db]/25 px-2 py-[3px] font-mono text-[4px] tracking-[0.08em] text-white/85">
              Смотреть кейсы
            </span>
          </div>
          <div className="mt-[5px] flex flex-wrap gap-1">
            <span className="flex items-center gap-[3px] rounded-full border border-[#efe9db]/12 bg-white/[0.03] px-1.5 py-[2px] font-mono text-[3.5px] text-[#efe9db]/60">
              <i className="mini-blink block h-[4px] w-[4px] rounded-full bg-[#7fae8a]" />
              принимаем дела до 18:00
            </span>
            <span className="rounded-full border border-[#efe9db]/12 bg-white/[0.03] px-1.5 py-[2px] font-mono text-[3.5px] text-[#efe9db]/60">
              разбор дела — 1 рабочий день
            </span>
            <span className="rounded-full border border-[#efe9db]/12 bg-white/[0.03] px-1.5 py-[2px] font-mono text-[3.5px] text-[#efe9db]/60">
              Новосибирск · Москва
            </span>
          </div>
        </div>

        {/* Фото Фемиды: та же бронза, что в реальном демо */}
        <div className="relative w-[30%] shrink-0">
          <div className="overflow-hidden rounded-md border border-[#c9a35c]/40 shadow-[0_8px_18px_rgba(0,0,0,0.7)]">
            <img
              src={assetPath("/works/siberia-legal/img/thumbs/hero.jpg")}
              alt=""
              loading="lazy"
              decoding="async"
              className="h-14 w-full object-cover brightness-[0.85]"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-[#0e0d0b]/85 via-transparent to-transparent" />
          </div>
          <span className="absolute left-[-6%] top-[8%] whitespace-nowrap rounded-full border border-[#c9a35c]/40 bg-[#0e0d0b]/90 px-1.5 py-[2px] font-mono text-[3.5px] text-[#efe9db]/80 shadow-[0_2px_6px_rgba(0,0,0,0.6)]">
            <b className="text-[#e2c286]">300+</b> выигранных дел
          </span>
          <span className="absolute bottom-[10%] right-[-4%] whitespace-nowrap rounded-full border border-[#c9a35c]/40 bg-[#0e0d0b]/90 px-1.5 py-[2px] font-mono text-[3.5px] text-[#efe9db]/80 shadow-[0_2px_6px_rgba(0,0,0,0.6)]">
            15 лет · практика в СФРА
          </span>
        </div>
      </div>

      {/* Бегущая строка: практики */}
      <div className="overflow-hidden border-y border-[#efe9db]/12 bg-white/[0.025] py-[3px]">
        <div className="flex w-max">
          {["арбитраж", "корпоративные споры", "банкротство", "налоги", "недвижимость", "абонентское обслуживание"].map((t, i) => (
            <span
              key={`${i}-${t}`}
              className="whitespace-nowrap font-display text-[4.5px] font-semibold uppercase tracking-[0.12em] text-[#efe9db]/55"
            >
              {t}
              <i className="px-[5px] not-italic text-[#c9a35c]">§</i>
            </span>
          ))}
          {["арбитраж", "корпоративные споры", "банкротство", "налоги", "недвижимость", "абонентское обслуживание"].map((t, i) => (
            <span
              key={`b-${i}-${t}`}
              className="whitespace-nowrap font-display text-[4.5px] font-semibold uppercase tracking-[0.12em] text-[#efe9db]/55"
            >
              {t}
              <i className="px-[5px] not-italic text-[#c9a35c]">§</i>
            </span>
          ))}
        </div>
      </div>

      {/* Практики: фильтры + шесть карточек с ценами */}
      <div className="mx-[4%]">
        <div className="flex items-end justify-between gap-[3%]">
          <div>
            <p className="font-mono text-[3.5px] font-medium uppercase tracking-[0.32em] text-[#c9a35c]">
              — практики и ставки
            </p>
            <h3 className="mt-[2px] font-display text-[7px] font-bold leading-[1.12] text-white">
              Шесть направлений, <i className="text-[#e2c286]">один стандарт</i>
            </h3>
          </div>
          <div className="flex gap-1">
            <span className="rounded-full bg-[#efe9db] px-1.5 py-[2px] font-mono text-[3.5px] font-semibold text-[#16120a]">
              Все · 6
            </span>
            <span className="rounded-full border border-[#efe9db]/25 px-1.5 py-[2px] font-mono text-[3.5px] text-[#efe9db]/70">
              Суды · 2
            </span>
            <span className="rounded-full border border-[#efe9db]/25 px-1.5 py-[2px] font-mono text-[3.5px] text-[#efe9db]/70">
              Бизнес · 3
            </span>
          </div>
        </div>

        <div className="mt-1 grid grid-cols-3 gap-1">
          {[
            { n: "01", g: "⇄", t: "Корпоративные споры", d: "Конфликты учредителей, выход из состава, оспаривание сделок — аккуратно и без огласки.", p: "от 60 000 ₽" },
            { n: "02", g: "⚖", t: "Арбитраж и суды", d: "Взыскание долгов, договорные споры. Средний срок дела — на месяц быстрее рынка.", p: "от 90 000 ₽" },
            { n: "03", g: "◱", t: "Банкротство и долги", d: "Субсидиарная ответственность, защита имущества. Тактику — до заявления кредиторов.", p: "от 45 000 ₽" },
            { n: "04", g: "₽", t: "Налоговые споры", d: "Доначисления, разрывы НДС, запросы инспекции. Позиция — так, чтобы штраф не рос.", p: "от 70 000 ₽" },
            { n: "05", g: "◈", t: "Недвижимость и земля", d: "Сделки, споры аренды, регистрация. Проверяем историю объекта на 10 лет назад.", p: "от 35 000 ₽" },
            { n: "06", g: "⟫", t: "Абонентское обслуживание", d: "Внешний юридический отдел: договоры, претензии, консультации — фикс в месяц.", p: "от 30 000 ₽/мес", gold: true },
          ].map((p) => (
            <div
              key={p.n}
              className={`flex flex-col rounded-md border bg-gradient-to-b from-[#15130f] to-[#100e0b]/60 px-1.5 py-1 shadow-[0_2px_8px_rgba(0,0,0,0.5)] ${
                p.gold ? "border-[#c9a35c]/40" : "border-[#efe9db]/12"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[3.5px] tracking-[0.1em] text-[#c9a35c]">{p.n}</span>
                <span className="text-[7px] leading-none text-[#9a7748]">{p.g}</span>
              </div>
              <span className="mt-[3px] font-display text-[4.5px] font-bold leading-[1.15] text-white">{p.t}</span>
              <span className="mt-[2px] text-[3.5px] leading-[1.5] text-[#efe9db]/60">{p.d}</span>
              <span className="mt-auto flex items-center justify-between border-t border-[#efe9db]/12 pt-[3px]">
                <span className="font-mono text-[4px] font-bold text-[#e2c286]">{p.p}</span>
                <span className="text-[3.5px] font-semibold text-[#efe9db]/70">
                  Обсудить <i className="not-italic text-[#c9a35c]">→</i>
                </span>
              </span>
            </div>
          ))}
        </div>
        <p className="mt-1.5 text-center font-mono text-[3.5px] leading-[1.5] text-[#efe9db]/40">
          Точная смета — после брифа в течение рабочего дня. Затраты фиксируем в договоре:
          <b className="text-white/85"> без «допов» посреди дела</b>.
        </p>
      </div>

      {/* Кейсы: суммы, за которые фирма отвечает */}
      <div className="mx-[4%]">
        <div className="flex items-end justify-between gap-[3%]">
          <div>
            <p className="font-mono text-[3.5px] font-medium uppercase tracking-[0.32em] text-[#c9a35c]">
              — кейсы
            </p>
            <h3 className="mt-[2px] font-display text-[7px] font-bold leading-[1.12] text-white">
              Суммы, за которые <i className="text-[#e2c286]">мы отвечаем</i>
            </h3>
          </div>
          <span className="max-w-[30%] text-right font-mono text-[3.5px] leading-[1.5] text-[#efe9db]/40">
            опубликованы с согласия доверителей · названия изменены
          </span>
        </div>

        <div className="mt-1 flex flex-col gap-1">
          {[
            {
              img: "/works/siberia-legal/img/thumbs/case-1.jpg",
              num: "Дело № А45-11842/2025",
              term: "9 месяцев",
              t: "Взыскание долга по строительному подряду",
              d: "Доказали факт выполненных работ через экспертизы и переписку.",
              a: "18,4 млн ₽",
              al: "взыскано с подрядчика",
              e: "+ 2,1 млн ₽ процентов",
            },
            {
              img: "/works/siberia-legal/img/thumbs/case-2.jpg",
              num: "Корпоративный конфликт",
              term: "6 месяцев",
              t: "Выход учредителя без потери бизнеса",
              d: "Согласовали выход с выплатой рассрочкой, блокировка снята.",
              a: "4,7 млн ₽",
              al: "выплата за долю",
              e: "работа без остановки",
            },
            {
              img: "/works/siberia-legal/img/thumbs/case-3.jpg",
              num: "Договорная работа",
              term: "до суда",
              t: "Спор по договору поставки оборудования",
              d: "Счёт подписан не уполномоченным лицом — мировая за 9 дней.",
              a: "0 ₽",
              al: "платить не пришлось",
              e: "экономия судебной стадии",
            },
          ].map((k) => (
            <div
              key={k.num}
              className="flex items-center gap-2 rounded-md border border-[#efe9db]/12 bg-gradient-to-r from-[#15130f] to-[#100e0b]/70 px-1.5 py-[2px]"
            >
              <div className="relative h-7 w-10 shrink-0 overflow-hidden rounded-[4px] border border-[#efe9db]/10 bg-[#1c1915]">
                <img src={assetPath(k.img)} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover brightness-[0.85]" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[3.5px] uppercase tracking-[0.14em] text-[#c9a35c]">{k.num}</span>
                  <span className="rounded-full border border-[#efe9db]/12 px-1 py-[1px] font-mono text-[3px] text-[#efe9db]/45">{k.term}</span>
                </div>
                <p className="mt-[1px] font-display text-[4.5px] font-bold leading-[1.15] text-white">{k.t}</p>
                <p className="mt-[1px] text-[3.5px] leading-[1.45] text-[#efe9db]/55">{k.d}</p>
              </div>
              <div className="shrink-0 text-right">
                <p className="whitespace-nowrap font-display text-[6.5px] font-bold leading-none text-[#e2c286]">{k.a}</p>
                <p className="mt-[2px] font-mono text-[3px] text-[#efe9db]/50">{k.al}</p>
                <p className="mt-[1px] font-mono text-[3px] text-[#efe9db]/35">{k.e}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* О фирме: текст-манифест + статуэтка + счётчики */}
      <div className="mx-[4%] grid grid-cols-[1.25fr_1fr] items-start gap-[4%]">
        <div>
          <p className="font-mono text-[3.5px] font-medium uppercase tracking-[0.32em] text-[#c9a35c]">
            — о фирме
          </p>
          <h3 className="mt-[2px] font-display text-[6.5px] font-bold leading-[1.18] text-white">
            Право — это работа с деталями.{" "}Мы работаем с <i className="text-[#e2c286]">деталями</i>.
          </h3>
          <p className="mt-[3px] text-[3.5px] leading-[1.6] text-[#efe9db]/65">
            Siberia Legal — юридическая фирма для владельцев бизнеса. У каждого дела есть один партнёр, который отвечает клиенту лично.
          </p>
          <p className="mt-[3px] text-[3.5px] leading-[1.6] text-[#efe9db]/65">
            Позиция строится до суда: первый раздел любого досье — список решений, которые сделают спор дешевле.
          </p>
          <div className="mt-1.5 grid grid-cols-2 gap-1">
            {[
              { v: "300", s: "+", l: "выигранных дел" },
              { v: "15", s: "", l: "лет практики" },
              { v: "18", s: " млрд", l: "активов под защитой" },
              { v: "92", s: "%", l: "клиентов возвращаются" },
            ].map((st) => (
              <div
                key={st.l}
                className="flex flex-col rounded-[4px] border border-[#efe9db]/12 bg-white/[0.02] px-1.5 py-[3px]"
              >
                <span className="whitespace-nowrap font-display text-[6.5px] font-bold leading-none text-white">
                  {st.v}
                  <i className="not-italic text-[3.5px] text-[#c9a35c]">{st.s}</i>
                </span>
                <span className="mt-[2px] font-mono text-[3px] uppercase tracking-[0.12em] text-[#efe9db]/40">
                  {st.l}
                </span>
              </div>
            ))}
          </div>
        </div>
        <figure className="relative mt-[1px] self-stretch">
          <div className="overflow-hidden rounded-md border border-[#c9a35c]/40">
            <img
              src={assetPath("/works/siberia-legal/img/thumbs/office.jpg")}
              alt=""
              loading="lazy"
              decoding="async"
              className="h-[46px] w-full object-cover brightness-[0.85]"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-[#0e0d0b]/85 via-transparent to-transparent" />
            <figcaption className="absolute bottom-[3px] left-[5px] right-[5px] font-mono text-[3px] leading-[1.4] text-[#efe9db]/70">
              Фемида на столе партнёра — присутствует на каждом первом совещании
            </figcaption>
          </div>
        </figure>
      </div>

      {/* Команда: три монограммы */}
      <div className="mx-[4%]">
        <div className="flex items-end justify-between gap-[3%]">
          <div>
            <p className="font-mono text-[3.5px] font-medium uppercase tracking-[0.32em] text-[#c9a35c]">
              — команда
            </p>
            <h3 className="mt-[2px] font-display text-[6.5px] font-bold leading-[1.12] text-white">
              Три имени, <i className="text-[#e2c286]">которые пишут ответы</i>
            </h3>
          </div>
          <span className="max-w-[32%] text-right font-mono text-[3.5px] leading-[1.5] text-[#efe9db]/40">
            партнёр ведёт дело от первого письма до исполнения решения
          </span>
        </div>

        <div className="mt-1.5 grid grid-cols-3 gap-1.5">
          {/* Сергей Минаков — монограмма */}
          <div className="relative flex flex-col overflow-hidden rounded-md border border-[#efe9db]/12 bg-[#15130f]">
            <div className="grid h-[22px] place-items-center border-b border-[#efe9db]/12 bg-[radial-gradient(60%_80%_at_50%_20%,rgba(201,163,92,0.2),transparent_70%)]">
              <span className="font-display text-[8px] font-bold italic tracking-[0.04em] text-[#9a7748]">СМ</span>
            </div>
            <div className="px-1.5 py-1">
              <p className="font-mono text-[2.5px] uppercase tracking-[0.2em] text-[#c9a35c]">управляющий партнёр</p>
              <p className="mt-[1px] font-display text-[5px] font-bold leading-[1.1] text-white">Сергей Минаков</p>
              <p className="mt-[1px] text-[3.5px] leading-[1.4] text-[#efe9db]/60">Арбитраж и корпоративные споры · к.ю.н.</p>
              <p className="mt-[2px] font-mono text-[3px] leading-[1.5] text-[#efe9db]/50">
                <b className="text-[#e2c286]">212</b> судебных дел лично
              </p>
              <span className="mt-auto block pt-[3px] font-mono text-[3.5px] font-semibold text-[#efe9db]/70">
                Написать Сергею <i className="not-italic text-[#c9a35c]">→</i>
              </span>
            </div>
          </div>

          {/* Анна Ковалёва — монограмма */}
          <div className="relative flex flex-col overflow-hidden rounded-md border border-[#efe9db]/12 bg-[#15130f]">
            <div className="grid h-[22px] place-items-center border-b border-[#efe9db]/12 bg-[radial-gradient(60%_80%_at_68%_22%,rgba(201,163,92,0.16),transparent_70%)]">
              <span className="font-display text-[8px] font-bold italic tracking-[0.04em] text-[#9a7748]">АК</span>
            </div>
            <div className="px-1.5 py-1">
              <p className="font-mono text-[2.5px] uppercase tracking-[0.2em] text-[#c9a35c]">партнёр</p>
              <p className="mt-[1px] font-display text-[5px] font-bold leading-[1.1] text-white">Анна Ковалёва</p>
              <p className="mt-[1px] text-[3.5px] leading-[1.4] text-[#efe9db]/60">Налоговые споры и банкротство</p>
              <p className="mt-[2px] font-mono text-[3px] leading-[1.5] text-[#efe9db]/50">
                <b className="text-[#e2c286]">64</b> дела против инспекций
              </p>
              <span className="mt-auto block pt-[3px] font-mono text-[3.5px] font-semibold text-[#efe9db]/70">
                Написать Анне <i className="not-italic text-[#c9a35c]">→</i>
              </span>
            </div>
          </div>

          {/* Дмитрий Ершов — монограмма */}
          <div className="relative flex flex-col overflow-hidden rounded-md border border-[#efe9db]/12 bg-[#15130f]">
            <div className="grid h-[22px] place-items-center border-b border-[#efe9db]/12 bg-[radial-gradient(60%_80%_at_30%_74%,rgba(154,119,72,0.18),transparent_70%)]">
              <span className="font-display text-[8px] font-bold italic tracking-[0.04em] text-[#9a7748]">ДЕ</span>
            </div>
            <div className="px-1.5 py-1">
              <p className="font-mono text-[2.5px] uppercase tracking-[0.2em] text-[#c9a35c]">старший юрист</p>
              <p className="mt-[1px] font-display text-[5px] font-bold leading-[1.1] text-white">Дмитрий Ершов</p>
              <p className="mt-[1px] text-[3.5px] leading-[1.4] text-[#efe9db]/60">Недвижимость, сделки и аренда</p>
              <p className="mt-[2px] font-mono text-[3px] leading-[1.5] text-[#efe9db]/50">
                <b className="text-[#e2c286]">140+</b> проверенных объектов
              </p>
              <span className="mt-auto block pt-[3px] font-mono text-[3.5px] font-semibold text-[#efe9db]/70">
                Написать Дмитрию <i className="not-italic text-[#c9a35c]">→</i>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* CTA: тёмная плита золотом и «зернами» */}
      <div className="relative mx-[4%] overflow-hidden rounded-lg border border-[#c9a35c]/35 bg-[radial-gradient(48%_62%_at_16%_8%,rgba(201,163,92,0.24),transparent_68%),radial-gradient(52%_66%_at_86%_96%,rgba(154,119,72,0.3),transparent_72%)] bg-[#17140f] px-[6%] py-[4%] text-center shadow-[0_10px_30px_rgba(0,0,0,0.9)]">
        <span className="absolute left-[6%] top-[16%] block h-2 w-[4px] rotate-[-24deg] rounded-full bg-gradient-to-b from-[#c9a35c]/60 to-[#9a7748]/30" />
        <span className="absolute bottom-[16%] right-[7%] block h-2 w-[4px] rotate-[28deg] rounded-full bg-gradient-to-b from-[#c9a35c]/60 to-[#9a7748]/30" />
        <p className="font-mono text-[3.5px] font-medium uppercase tracking-[0.32em] text-[#c9a35c]">
          проконсультируем бесплатно
        </p>
        <h3 className="mt-[2px] font-display text-[7px] font-bold leading-[1.1] text-white">
          Опишите дело — <i className="text-[#e2c286]">ответим за один день</i>
        </h3>
        <p className="mt-[2px] text-[3.5px] leading-[1.5] text-[#efe9db]/60">
          Риски, сроки, стратегия разом. Без юристов-стажёров и «приезжайте, всё расскажем при встрече».
        </p>
        <div className="mt-[6px] flex justify-center gap-1.5">
          <span className="rounded-full bg-gradient-to-br from-[#e2c286] to-[#9a7748] px-2 py-[3px] font-mono text-[4px] font-bold text-[#16120a]">
            Записаться на консультацию
          </span>
          <span className="rounded-full border border-[#efe9db]/25 px-2 py-[3px] font-mono text-[4px] text-white/85">
            +7 (383) 220-14-08
          </span>
        </div>
        <p className="mt-[5px] font-mono text-[3px] tracking-[0.06em] text-[#efe9db]/40">
          <i className="not-italic text-[#c9a35c]">✦</i> 30 минут · телефон или офис
          <i className="not-italic text-[#c9a35c]">&nbsp;✦</i> уведомление в Telegram мгновенно
        </p>
      </div>

      {/* Футер: тёмный подвал с брендом, разделами и контактами */}
      <div className="border-t border-[#efe9db]/12 bg-[#0b0a08] px-[4%] pb-[2%] pt-[3%] text-[#efe9db]">
        <div className="grid grid-cols-[1.2fr_auto_1fr] items-start gap-[5%]">
          <div>
            <p className="font-display text-[5.5px] font-bold tracking-[0.12em]">
              SIBERIA <i className="not-italic text-[#c9a35c]">LEGAL</i>
            </p>
            <p className="mt-[2px] max-w-[30ch] text-[3.5px] leading-[1.6] text-[#efe9db]/55">
              Юридическая фирма для владельцев бизнеса. Позиция — до суда, ответ — по существу.
            </p>
          </div>
          <div className="flex flex-col gap-[3px] font-mono text-[3.5px] tracking-[0.1em] text-[#efe9db]/60">
            <span>Практики</span>
            <span>Кейсы</span>
            <span>О фирме</span>
            <span>Команда</span>
          </div>
          <div className="justify-self-end text-right">
            <p className="font-mono text-[4.5px] font-bold text-white/90">+7 (383) 220-14-08</p>
            <p className="mt-[1px] font-mono text-[3.5px] text-[#efe9db]/60">inbox@siberialegal.ru</p>
            <p className="mt-[1px] font-mono text-[3px] text-[#efe9db]/45">Новосибирск, Красный проспект, 76 · офис 504</p>
            <span className="mt-[3px] flex justify-end gap-1">
              <span className="grid h-2 w-2 place-items-center rounded-full border border-[#efe9db]/25 font-mono text-[2.5px] font-bold text-[#efe9db]/75">TG</span>
              <span className="grid h-2 w-2 place-items-center rounded-full border border-[#efe9db]/25 font-mono text-[2.5px] font-bold text-[#efe9db]/75">VK</span>
            </span>
          </div>
        </div>
        <div className="mt-2 flex items-center justify-between border-t border-[#efe9db]/8 pt-[4px] font-mono text-[3px] text-[#efe9db]/35">
          <span>© 2026 Siberia Legal · практика — с 2011 года</span>
          <span>
            О кейсах <i className="px-[4px] not-italic text-[#efe9db]/20">·</i> Реквизиты
          </span>
        </div>
      </div>
    </div>
  );
}

/* ───────────── FitPulse Gym — энергичный фитнес-клуб ───────────── */

const GYM_RED = "#ff4d3d";

function GymScene() {
  const CUT = "polygon(9px 0, 100% 0, 100% calc(100% - 9px), calc(100% - 9px) 100%, 0 100%, 0 9px)";
  const CUT_SM = "polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px)";

  const pulse = [
    { h: "07", v: 6 }, { h: "08", v: 15 }, { h: "09", v: 26 }, { h: "10", v: 32 },
    { h: "11", v: 35 }, { h: "12", v: 30 }, { h: "13", v: 23 }, { h: "14", v: 18 },
    { h: "15", v: 24 }, { h: "16", v: 32 }, { h: "17", v: 45 }, { h: "18", v: 61 },
    { h: "19", v: 78 }, { h: "20", v: 84 }, { h: "21", v: 62 }, { h: "22", v: 34 }, { h: "23", v: 10 },
  ];

  const sched = [
    { m: "07:30", z: "зал 1", n: "Силовой фикс · присед", c: "М. Дорохов", load: 75, seats: "свободно 3/12", live: false },
    { m: "12:15", z: "студия", n: "Цикл · интервалы", c: "П. Градиер", load: 71, seats: "свободно 4/14", live: false },
    { m: "18:00", z: "зал 2", n: "Кроссфит WOD", c: "П. Градиер", load: 50, seats: "свободно 5/10", live: true },
    { m: "19:30", z: "бассейн", n: "Плавание для новичков", c: "И. Байкалов", load: 62, seats: "свободно 3/8", live: false },
    { m: "20:00", z: "студия", n: "Стретчинг · мобилити", c: "П. Градиер", load: 33, seats: "свободно 8/12", live: false },
  ];

  const coaches = [
    { num: "01", name: "Максим Дорохов", role: "силовой тренинг · пауэрлифтинг", bio: "КМС. Техника с первого визита: присед, жим, тяга.", f1: "9 лет стажа", f2: "310+ до цели" },
    { num: "02", name: "Полина Градиер", role: "функциональный · цикл", bio: "Утренний кроссфит и вечерний цикл: 45 минут до предела.", f1: "1200+ классов", f2: "5 лет в группах" },
    { num: "03", name: "Игорь Байкалов", role: "плавание · бокс", bio: "МС по плаванию. Дорожки утром, лапы вечером.", f1: "12 лет с пловцами", f2: "60% плавают за месяц" },
  ];

  const wins = [
    { img: "/works/fitpulse-gym/img/thumbs/case-1.jpg", tag: "4 месяца · 3 раза в неделю", name: "Марина, 34 — минус четырнадцать", d: "С быстрой ходьбы — к первому подтягиванию к третьему месяцу.", num: "14", unit: "кг вниз", extra: "−9 см в талии" },
    { img: "/works/fitpulse-gym/img/thumbs/case-2.jpg", tag: "10 месяцев · силовой цикл", name: "Андрей, 27 — со штанги на помост", d: "С болей в пояснице — к закрытым трём попыткам на турнире.", num: "540", unit: "кг в сумме", extra: "150 · 190 · 200" },
    { img: "/works/fitpulse-gym/img/thumbs/case-3.jpg", tag: "7 месяцев · бокс", name: "Тимур, 19 — с улицы на ринг", d: "Третий любительский бой выигран во втором раунде.", num: "3", unit: "боя", extra: "2 победы · 1 поражение" },
  ];

  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#0f0f10] text-[#f4f5f4]">
      {/* Навигация: конденс-лого + красная кнопка со скошенной фаской */}
      <div className="flex items-center justify-between px-[4%] pt-[2.5%]">
        <span className="font-display text-[5.5px] font-bold tracking-[0.12em] text-white">
          FIT<span style={{ color: GYM_RED }}>PULSE</span>
          <i className="not-italic font-medium text-white/40"> GYM</i>
        </span>
        <div className="flex items-center gap-1.5 font-mono text-[3.5px] uppercase tracking-[0.14em] text-[#f4f5f4]/55">
          <span>Клуб</span>
          <span>Расписание</span>
          <span>Тренеры</span>
          <span>Тарифы</span>
          <span
            className="px-1.5 py-[2px] font-bold tracking-[0.1em] text-white"
            style={{ backgroundColor: GYM_RED, clipPath: CUT_SM }}
          >
            Пробная — бесплатно
          </span>
        </div>
      </div>

      {/* Хиро: заголовок-манифест + живой «пульс зала» (уникальная фишка кейса) */}
      <div className="grid grid-cols-[1.1fr_0.9fr] items-center gap-[3%] px-[4%]">
        <div>
          <p className="font-mono text-[3.5px] uppercase tracking-[0.3em]" style={{ color: GYM_RED }}>
            фитнес-клуб · новосибирск
          </p>
          <h2 className="mt-[3px] font-display text-[9.5px] font-bold uppercase leading-[1.06] text-white">
            Сильных здесь не держат —<br />
            <i style={{ color: GYM_RED }}>их здесь делают</i>
          </h2>
          <p className="mt-[3px] max-w-[44ch] text-[4px] leading-[1.6] text-[#f4f5f4]/60">
            Тренажёрный зал 900 м², 25-метровый бассейн, ринг и студии групповых
            программ. Работаем ежедневно с 07:00 до 23:00.
          </p>
          <div className="mt-[5px] flex gap-1.5">
            <span
              className="px-2 py-[3px] font-mono text-[4px] font-bold text-white"
              style={{ backgroundColor: GYM_RED, clipPath: CUT_SM }}
            >
              Записаться на пробную
            </span>
            <span
              className="border border-white/20 px-2 py-[3px] font-mono text-[4px] text-white/85"
              style={{ clipPath: CUT_SM }}
            >
              Расписание недели
            </span>
          </div>
          <div className="mt-[5px] flex flex-wrap gap-1">
            <span className="flex items-center gap-[3px] border border-white/12 px-1.5 py-[2px] font-mono text-[3.5px] text-[#f4f5f4]/65" style={{ clipPath: CUT_SM }}>
              <i className="mini-blink block h-[4px] w-[4px] rounded-full bg-[#58c07a]" />
              мы открыты — до 23:00
            </span>
            <span
              className="border px-1.5 py-[2px] font-mono text-[3.5px] text-white"
              style={{ borderColor: "rgba(255,77,61,0.42)", backgroundColor: "rgba(255,77,61,0.14)", clipPath: CUT_SM }}
            >
              первая тренировка — бесплатно
            </span>
            <span className="border border-white/12 px-1.5 py-[2px] font-mono text-[3.5px] text-[#f4f5f4]/65" style={{ clipPath: CUT_SM }}>
              бассейн 25 м · 6 дорожек
            </span>
          </div>
        </div>

        {/* Пульс зала: бары занятости 07–23, красный — текущий час */}
        <div
          className="border border-white/12 px-[6%] py-[2.5%]"
          style={{ clipPath: CUT, background: "linear-gradient(170deg, #17191c, rgba(23,25,28,0.5))" }}
        >
          <div className="flex items-center justify-between">
            <span className="font-display text-[4.5px] font-bold uppercase tracking-[0.26em] text-white">
              ПУЛЬС ЗАЛА
            </span>
            <span className="flex items-center gap-[3px] font-mono text-[3px] text-[#f4f5f4]/55">
              <i className="mini-blink block h-[3px] w-[3px] rounded-full" style={{ backgroundColor: GYM_RED }} />
              18:20 · ~64 человека
            </span>
          </div>
          <div className="mt-[4px] flex h-[26px] items-end gap-[2px]">
            {pulse.map((b) => (
              <span
                key={`ph-${b.h}`}
                className={`flex-1 ${b.h === "18" ? "" : b.v < 20 ? "bg-white/[0.06]" : "bg-gradient-to-b from-white/25 to-white/[0.07]"}`}
                style={{
                  height: `${Math.max(7, Math.round((b.v / 90) * 100))}%`,
                  ...(b.h === "18" ? { background: "linear-gradient(180deg, #ff4d3d, #c73a2c)", boxShadow: "0 0 8px rgba(255,77,61,0.5)" } : {}),
                }}
              />
            ))}
          </div>
          <div className="mt-[2px] flex justify-between font-mono text-[2.5px] text-white/30">
            <span>07</span><span>10</span><span>13</span><span>16</span><span>19</span><span>22</span>
          </div>
          <div className="mt-[3px] flex justify-between border-t border-white/10 pt-[3px] text-[3px] text-[#f4f5f4]/50">
            <span>
              <b className="font-display text-[5.5px] font-bold" style={{ color: GYM_RED }}>18:00</b>
              <i className="ml-[3px] not-italic">до ближайшей группы</i>
            </span>
            <span>
              <b className="font-display text-[5.5px] font-bold" style={{ color: GYM_RED }}>92</b>
              <i className="ml-[3px] not-italic">тренажёра · зал 2 уровня</i>
            </span>
          </div>
        </div>
      </div>

      {/* Панорама зала: то же фото, что в реальном демо */}
      <div className="mx-[4%] overflow-hidden border" style={{ borderColor: "rgba(255,77,61,0.42)", clipPath: CUT }}>
        <div className="relative">
          <img
            src={assetPath("/works/fitpulse-gym/img/thumbs/hero.jpg")}
            alt=""
            loading="lazy"
            decoding="async"
            className="h-[46px] w-full object-cover"
            style={{ objectPosition: "50% 62%", filter: "brightness(0.82) contrast(1.08) saturate(1.05)" }}
          />
          <span className="absolute inset-0 bg-gradient-to-t from-[#0f0f10]/85 via-transparent to-transparent" />
          <span className="absolute bottom-[4px] left-[8px] font-mono text-[3px] uppercase tracking-[0.14em] text-white">
            2 уровня · 900 м² железа · 92 тренажёра
          </span>
        </div>
      </div>

      {/* Тикер направлений */}
      <div className="overflow-hidden border-y border-white/10 py-[3px]" style={{ backgroundColor: "rgba(255,77,61,0.05)" }}>
        <div className="flex w-max">
          {["тренажёры", "кроссфит", "бассейн", "бокс", "йога", "цикл", "стретчинг", "сауна"].map((t, i) => (
            <span key={`t-${i}-${t}`} className="whitespace-nowrap font-display text-[4.5px] font-semibold uppercase tracking-[0.14em] text-[#f4f5f4]/55">
              {t}
              <i className="px-[6px] not-italic" style={{ color: GYM_RED }}>⚡</i>
            </span>
          ))}
          {["тренажёры", "кроссфит", "бассейн", "бокс", "йога", "цикл", "стретчинг", "сауна"].map((t, i) => (
            <span key={`u-${i}-${t}`} className="whitespace-nowrap font-display text-[4.5px] font-semibold uppercase tracking-[0.14em] text-[#f4f5f4]/55">
              {t}
              <i className="px-[6px] not-italic" style={{ color: GYM_RED }}>⚡</i>
            </span>
          ))}
        </div>
      </div>

      {/* Клуб: четыре площадки + бассейн + счётчики */}
      <div className="mx-[4%]">
        <div className="flex items-end justify-between gap-[3%]">
          <h3 className="font-display text-[7px] font-bold uppercase leading-[1.12] text-white">
            Четыре площадки, <i style={{ color: GYM_RED }}>один абонемент</i>
          </h3>
          <span className="max-w-[30%] text-right font-mono text-[3px] text-[#f4f5f4]/40">
            переход между зонами — в одном пропуске
          </span>
        </div>
        <div className="mt-[4px] grid grid-cols-[0.9fr_1.1fr] items-stretch gap-[2.5%]">
          <figure className="relative overflow-hidden border border-white/12" style={{ clipPath: CUT }}>
            <img
              src={assetPath("/works/fitpulse-gym/img/thumbs/pool.jpg")}
              alt=""
              loading="lazy"
              decoding="async"
              className="h-full min-h-[44px] w-full object-cover"
              style={{ filter: "saturate(1.08) brightness(0.92)" }}
            />
            <span className="absolute inset-0 bg-gradient-to-t from-[#0f0f10]/85 via-transparent to-transparent" />
            <figcaption className="absolute bottom-[4px] left-[8px] right-[8px] font-mono text-[3px] text-white">
              <b style={{ color: GYM_RED }}>бассейн 25 м</b> · 6 дорожек · аквазона
            </figcaption>
          </figure>
          <div className="grid grid-cols-2 gap-[3%]">
            {[
              { n: "Тренажёрный зал", d: "Рамы, гантельный ряд до 50 кг, платформы для тяги." },
              { n: "Ринг и единоборства", d: "Классический ринг, груши и лапы, спарринги по субботам." },
              { n: "Студии групповых", d: "Цикл со светом и звуком, зал кроссфита и мягкая студия." },
              { n: "Восстановление", d: "Сауна и соляная комната — входят в любой тариф." },
            ].map((c, i) => (
              <div
                key={`c-${i}`}
                className="relative border border-white/10 px-[6px] py-[4px]"
                style={{ clipPath: CUT_SM, background: "linear-gradient(170deg, #17191c, rgba(23,25,28,0.4))" }}
              >
                <span
                  className="absolute left-0 top-0 h-full w-[3px]"
                  style={{ background: "linear-gradient(180deg, #ff4d3d, #c73a2c)", transform: "skewX(-6deg)", transformOrigin: "0 0" }}
                />
                <p className="font-display text-[4.5px] font-bold uppercase text-white">{c.n}</p>
                <p className="mt-[1px] text-[3.5px] leading-[1.5] text-[#f4f5f4]/55">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-[4px] grid grid-cols-4 gap-[2.5%]">
          {[
            { v: "1400", e: "м²", l: "площадь клуба" },
            { v: "92", e: "", l: "тренажёра в зале" },
            { v: "38", e: "", l: "занятий в неделю" },
            { v: "16", e: "ч", l: "работаем ежедневно" },
          ].map((s) => (
            <div key={`s-${s.l}`} className="border border-white/10 px-[5px] py-[3px]" style={{ clipPath: CUT_SM }}>
              <p className="whitespace-nowrap font-display text-[6.5px] font-bold leading-none text-white">
                {s.v}
                <i className="ml-[1px] text-[3.5px] not-italic" style={{ color: GYM_RED }}>{s.e}</i>
              </p>
              <p className="mt-[2px] font-mono text-[2.5px] uppercase tracking-[0.12em] text-[#f4f5f4]/40">{s.l}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Расписание: вкладки дней, «идёт», полосы занятости */}
      <div className="mx-[4%]" style={{ background: "linear-gradient(90deg, transparent, rgba(255,77,61,0.05) 50%, transparent)" }}>
        <div className="flex items-end justify-between gap-[3%]">
          <h3 className="font-display text-[7px] font-bold uppercase leading-[1.12] text-white">
            Ближайшая группа — <i style={{ color: GYM_RED }}>сегодня</i>
          </h3>
          <span className="font-mono text-[3px] text-[#f4f5f4]/40">пробное — в любой группе</span>
        </div>
        <div className="mt-[4px] flex flex-wrap gap-[3px]">
          {["ПН", "ВТ", "СР", "ЧТ", "ПТ", "СБ", "ВС"].map((d) => {
            const active = d === "СР";
            return (
              <span
                key={`d-${d}`}
                className="relative px-[5px] py-[2px] font-display text-[3.5px] font-bold uppercase tracking-[0.18em]"
                style={
                  active
                    ? { backgroundColor: GYM_RED, color: "#fff", clipPath: CUT_SM }
                    : { border: "1px solid rgba(255,255,255,0.2)", color: "rgba(244,245,244,0.55)", clipPath: CUT_SM }
                }
              >
                {d}
                {d === "ВТ" && <i className="mini-blink absolute right-[2px] top-[1px] block h-[3px] w-[3px] rounded-full" style={{ backgroundColor: GYM_RED }} />}
              </span>
            );
          })}
        </div>
        <div className="mt-[4px] flex flex-col gap-[3px]">
          {sched.map((r) => (
            <div
              key={`r-${r.m}`}
              className="flex items-center gap-[6px] border px-[6px] py-[3px]"
              style={{
                clipPath: CUT_SM,
                borderColor: r.live ? "rgba(255,77,61,0.42)" : "rgba(255,255,255,0.1)",
                background: "linear-gradient(170deg, #17191c, rgba(23,25,28,0.5))",
              }}
            >
              <span className="w-[16px] whitespace-nowrap font-display text-[5.5px] font-bold" style={{ color: GYM_RED }}>{r.m}</span>
              <span className="border border-white/12 px-[3px] py-[1px] font-mono text-[3px] uppercase tracking-[0.1em] text-white/45">{r.z}</span>
              <span className="min-w-0 flex-1 truncate text-[4px] font-semibold text-white/90">
                {r.n}
                <i className="ml-[4px] not-italic font-mono text-[3px] text-[#f4f5f4]/35">{r.c}</i>
              </span>
              {r.live && (
                <span className="mini-blink font-mono text-[3px] font-bold uppercase tracking-[0.12em]" style={{ color: GYM_RED }}>
                  идёт
                </span>
              )}
              <span className="h-[3px] w-[26px] shrink-0 bg-white/10">
                <span className="block h-full" style={{ width: `${r.load}%`, background: "linear-gradient(90deg, #c73a2c, #ff4d3d)" }} />
              </span>
              <span className="w-[34px] shrink-0 text-right font-mono text-[3px] text-[#f4f5f4]/50">{r.seats}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Тренеры: штриховые номера вместо фото (уникально для кейса) */}
      <div className="mx-[4%]">
        <div className="flex items-end justify-between gap-[3%]">
          <h3 className="font-display text-[7px] font-bold uppercase leading-[1.12] text-white">
            Три профессии, <i style={{ color: GYM_RED }}>ноль случайных людей</i>
          </h3>
          <span className="font-mono text-[3px] text-[#f4f5f4]/40">практикующие спортсмены</span>
        </div>
        <div className="mt-[4px] grid grid-cols-3 gap-[2.5%]">
          {coaches.map((t) => (
            <div
              key={`t-${t.num}`}
              className="flex flex-col border border-white/10 px-[6px] py-[4px]"
              style={{ clipPath: CUT, background: "linear-gradient(170deg, #17191c, rgba(20,22,25,0.6))" }}
            >
              <div className="flex items-end justify-between">
                <span
                  className="font-display text-[9px] font-bold leading-[0.9]"
                  style={{ color: "transparent", WebkitTextStroke: `1px ${GYM_RED}` }}
                >
                  {t.num}
                </span>
                <span className="h-[3px] w-[14px]" style={{ background: "linear-gradient(90deg, #ff4d3d, transparent)", transform: "skewX(-24deg)" }} />
              </div>
              <p className="mt-[3px] font-display text-[4.5px] font-bold uppercase text-white">{t.name}</p>
              <p className="mt-[1px] font-mono text-[3px] uppercase tracking-[0.14em]" style={{ color: GYM_RED }}>{t.role}</p>
              <p className="mt-[2px] text-[3.5px] leading-[1.5] text-[#f4f5f4]/55">{t.bio}</p>
              <p className="mt-[3px] border-t border-white/10 pt-[3px] text-[3px] text-[#f4f5f4]/55">
                <b className="font-mono" style={{ color: GYM_RED }}>{t.f1}</b>
                <i className="mx-[4px] not-italic text-white/20">·</i>
                <b className="font-mono" style={{ color: GYM_RED }}>{t.f2}</b>
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Тарифы + калькулятор */}
      <div className="mx-[4%]">
        <h3 className="font-display text-[7px] font-bold uppercase leading-[1.12] text-white">
          Собери свой <i style={{ color: GYM_RED }}>абонемент</i>
        </h3>
        <div className="mt-[4px] grid grid-cols-3 gap-[2.5%]">
          {[
            { n: "Разовый", p: "450 ₽", list: ["любая площадка — 1 визит", "полотенце и шкафчик", "без обязательств"], hot: false },
            { n: "Месяц без лимитов", p: "3 900 ₽", sub: "/мес", list: ["зал + бассейн + все группы", "гостевой визит для друга", "заморозка до 14 дней"], hot: true },
            { n: "Полгода", p: "19 900 ₽", list: ["эквивалент 3 315 ₽/мес", "заморозка 30 дней", "2 персональные в подарок"], hot: false },
          ].map((t) => (
            <div
              key={`p-${t.n}`}
              className="relative flex flex-col border px-[6px] py-[4px]"
              style={
                t.hot
                  ? { borderColor: "rgba(255,77,61,0.42)", clipPath: CUT, background: "linear-gradient(170deg, rgba(255,77,61,0.12), rgba(20,22,25,0.7) 55%)" }
                  : { borderColor: "rgba(255,255,255,0.1)", clipPath: CUT, background: "linear-gradient(170deg, #17191c, rgba(20,22,25,0.6))" }
              }
            >
              {t.hot && (
                <span
                  className="absolute right-[-1px] top-[-1px] px-[5px] py-[1px] font-display text-[3px] font-bold tracking-[0.2em] text-white"
                  style={{ backgroundColor: GYM_RED, clipPath: "polygon(5px 0, 100% 0, 100% 100%, 0 100%)" }}
                >
                  ХИТ
                </span>
              )}
              <p className="font-mono text-[3px] uppercase tracking-[0.2em] text-[#f4f5f4]/40">{t.n}</p>
              <p className="mt-[2px] whitespace-nowrap font-display text-[7.5px] font-bold leading-none text-white">
                {t.p}
                {t.sub && <i className="ml-[1px] text-[3.5px] not-italic" style={{ color: GYM_RED }}>{t.sub}</i>}
              </p>
              <ul className="mt-[3px] flex flex-col gap-[1px] border-t border-white/10 pt-[3px]">
                {t.list.map((li) => (
                  <li key={`l-${li}`} className="text-[3.5px] leading-[1.45] text-[#f4f5f4]/55">
                    <i className="mr-[2px] not-italic" style={{ color: GYM_RED }}>⚡</i>
                    {li}
                  </li>
                ))}
              </ul>
              <span
                className="mt-[4px] py-[3px] text-center font-mono text-[3.5px] font-bold uppercase tracking-[0.1em]"
                style={t.hot ? { backgroundColor: GYM_RED, color: "#fff", clipPath: CUT_SM } : { border: "1px solid rgba(255,255,255,0.25)", color: "rgba(255,255,255,0.85)", clipPath: CUT_SM }}
              >
                {t.hot ? "Взять месяц" : t.n === "Разовый" ? "Купить разовый" : "Взять полгода"}
              </span>
            </div>
          ))}
        </div>

        {/* Калькулятор: зона × период → цена с выгодой */}
        <div
          className="mt-[4px] grid grid-cols-[1fr_1fr_0.9fr] items-end gap-[4%] border border-white/10 px-[6px] py-[5px]"
          style={{ clipPath: CUT, background: "linear-gradient(170deg, #1f2226, rgba(20,22,25,0.4))" }}
        >
          <div>
            <p className="font-mono text-[2.5px] uppercase tracking-[0.2em] text-white/35">зона</p>
            <div className="mt-[2px] flex flex-wrap gap-[3px]">
              {["Зал", "Зал + бассейн", "Всё включено"].map((z) => {
                const on = z === "Зал";
                return (
                  <span
                    key={`z-${z}`}
                    className="px-[4px] py-[2px] font-mono text-[3px] font-semibold"
                    style={on ? { backgroundColor: GYM_RED, color: "#fff", clipPath: CUT_SM } : { border: "1px solid rgba(255,255,255,0.2)", color: "rgba(244,245,244,0.55)", clipPath: CUT_SM }}
                  >
                    {z}
                  </span>
                );
              })}
            </div>
          </div>
          <div>
            <p className="font-mono text-[2.5px] uppercase tracking-[0.2em] text-white/35">период</p>
            <div className="mt-[2px] flex flex-wrap gap-[3px]">
              {["1 мес", "3 мес · −10%", "6 мес · −15%"].map((m) => {
                const on = m === "1 мес";
                return (
                  <span
                    key={`m-${m}`}
                    className="px-[4px] py-[2px] font-mono text-[3px] font-semibold"
                    style={on ? { backgroundColor: GYM_RED, color: "#fff", clipPath: CUT_SM } : { border: "1px solid rgba(255,255,255,0.2)", color: "rgba(244,245,244,0.55)", clipPath: CUT_SM }}
                  >
                    {m}
                  </span>
                );
              })}
            </div>
          </div>
          <div className="border-l-2 pl-[6px]" style={{ borderColor: GYM_RED }}>
            <p className="whitespace-nowrap font-display text-[9px] font-bold leading-none text-white">
              3 900 <i className="text-[5px] not-italic" style={{ color: GYM_RED }}>₽</i>
            </p>
            <p className="mt-[2px] font-mono text-[3px] text-white/40">без скидки · 3 900 ₽/мес · зал · 1 мес</p>
          </div>
        </div>
      </div>

      {/* Результаты участников: фото + большие красные числа */}
      <div className="mx-[4%]">
        <h3 className="font-display text-[7px] font-bold uppercase leading-[1.12] text-white">
          Метал, а не <i style={{ color: GYM_RED }}>обещания</i>
        </h3>
        <div className="mt-[4px] flex flex-col gap-[3px]">
          {wins.map((w) => (
            <div
              key={`w-${w.name}`}
              className="grid grid-cols-[42px_1fr_auto] items-center gap-[6px] border border-white/10 px-[6px] py-[3px]"
              style={{ clipPath: CUT, background: "linear-gradient(165deg, #17191c, rgba(18,20,23,0.75))" }}
            >
              <div className="h-[24px] w-[42px] overflow-hidden border border-white/10" style={{ clipPath: CUT_SM }}>
                <img src={assetPath(w.img)} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" style={{ filter: "brightness(0.85) saturate(1.05)" }} />
              </div>
              <div className="min-w-0">
                <div className="flex items-center justify-between gap-[4px]">
                  <span className="border border-white/12 px-[3px] py-[1px] font-mono text-[2.5px] uppercase tracking-[0.1em] text-white/40">{w.tag}</span>
                  <span className="font-mono text-[2.5px] text-white/30">{w.extra}</span>
                </div>
                <p className="mt-[1px] truncate font-display text-[4.5px] font-bold uppercase text-white">{w.name}</p>
                <p className="truncate text-[3.5px] text-[#f4f5f4]/55">{w.d}</p>
              </div>
              <div className="shrink-0 text-right">
                <p className="whitespace-nowrap font-display text-[9px] font-bold leading-none" style={{ color: GYM_RED }}>{w.num}</p>
                <p className="mt-[1px] font-mono text-[2.5px] text-[#f4f5f4]/50">{w.unit}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA: красная плита со скошенными углами и диагональными слэшами */}
      <div
        className="relative mx-[4%] overflow-hidden border px-[6%] py-[4%] text-center"
        style={{
          clipPath: "polygon(14px 0, 100% 0, 100% calc(100% - 14px), calc(100% - 14px) 100%, 0 100%, 0 14px)",
          borderColor: "rgba(255,77,61,0.42)",
          background:
            "radial-gradient(48% 62% at 16% 8%, rgba(255,77,61,0.2), transparent 68%), radial-gradient(52% 66% at 86% 96%, rgba(199,58,44,0.26), transparent 72%), linear-gradient(165deg, #191b1e, #101113 70%)",
        }}
      >
        <span className="absolute left-[7%] top-[16%] h-[28px] w-[4px]" style={{ background: "linear-gradient(180deg, #ff4d3d, rgba(255,77,61,0.1))", transform: "skewX(-24deg)" }} />
        <span className="absolute bottom-[16%] right-[7%] h-[28px] w-[4px]" style={{ background: "linear-gradient(180deg, #ff4d3d, rgba(255,77,61,0.1))", transform: "skewX(-24deg)" }} />
        <p className="font-mono text-[3.5px] uppercase tracking-[0.32em]" style={{ color: GYM_RED }}>
          — первая тренировка бесплатно
        </p>
        <h3 className="mt-[3px] font-display text-[8px] font-bold uppercase leading-[1.08] text-white">
          Приходи на пробную — <i style={{ color: GYM_RED }}>решишь сразу</i>
        </h3>
        <p className="mx-auto mt-[3px] max-w-[52ch] text-[4px] leading-[1.6] text-[#f4f5f4]/60">
          Один визит — вся карта клуба: зал, бассейн, любая группа. Осталось 6 слотов
          на ближайшие выходные.
        </p>
        <div className="mt-[6px] flex justify-center gap-1.5">
          <span
            className="mini-pulse px-3 py-[4px] font-mono text-[4px] font-bold text-white"
            style={{ backgroundColor: GYM_RED, clipPath: CUT_SM }}
          >
            Выбрать слот
          </span>
          <span
            className="px-2.5 py-[3px] font-mono text-[4px] text-white/85"
            style={{ border: "1px solid rgba(255,255,255,0.25)", clipPath: CUT_SM }}
          >
            +7 (383) 210-88-03
          </span>
        </div>
        <p className="mt-[5px] font-mono text-[3px] tracking-[0.06em] text-[#f4f5f4]/40">
          <i className="not-italic" style={{ color: GYM_RED }}>⚡</i> 60 минут · любая площадка
          <i className="px-[4px] not-italic" style={{ color: GYM_RED }}>⚡</i> форма и полотенце — бесплатно
          <i className="px-[4px] not-italic" style={{ color: GYM_RED }}>⚡</i> запись улетает в Telegram мгновенно
        </p>
      </div>

      {/* Футер: бренд, разделы, контакты */}
      <div className="border-t border-white/10 bg-[#0b0b0c] px-[4%] pb-[2%] pt-[3%]">
        <div className="grid grid-cols-[1.2fr_auto_1fr] items-start gap-[5%]">
          <div>
            <p className="font-display text-[5.5px] font-bold tracking-[0.12em] text-white">
              FIT<span style={{ color: GYM_RED }}>PULSE</span> <i className="not-italic font-medium text-white/40">GYM</i>
            </p>
            <p className="mt-[2px] max-w-[32ch] text-[3.5px] leading-[1.6] text-[#f4f5f4]/55">
              Фитнес-клуб полного цикла: форму строят дисциплиной — и немного железом.
            </p>
          </div>
          <div className="flex flex-col gap-[3px] font-mono text-[3.5px] tracking-[0.1em] text-[#f4f5f4]/60">
            <span>Клуб</span>
            <span>Расписание</span>
            <span>Тренеры</span>
            <span>Тарифы</span>
          </div>
          <div className="justify-self-end text-right">
            <p className="font-mono text-[4.5px] font-bold text-white/90">+7 (383) 210-88-03</p>
            <p className="mt-[1px] font-mono text-[3.5px] text-[#f4f5f4]/60">hello@fitpulse-gym.ru</p>
            <p className="mt-[1px] font-mono text-[3px] text-[#f4f5f4]/45">Новосибирск, Советская, 64 · ежедневно 07:00–23:00</p>
            <span className="mt-[3px] flex justify-end gap-1">
              <span className="grid h-2 w-2 place-items-center border font-mono text-[2.5px] font-bold text-[#f4f5f4]/75" style={{ borderColor: "rgba(255,255,255,0.25)", clipPath: CUT_SM }}>TG</span>
              <span className="grid h-2 w-2 place-items-center border font-mono text-[2.5px] font-bold text-[#f4f5f4]/75" style={{ borderColor: "rgba(255,255,255,0.25)", clipPath: CUT_SM }}>VK</span>
            </span>
          </div>
        </div>
        <div className="mt-2 flex items-center justify-between border-t border-white/8 pt-[4px] font-mono text-[3px] text-[#f4f5f4]/35">
          <span>© 2026 FitPulse Gym · железо с 2018 года</span>
          <span>
            Правила клуба <i className="px-[4px] not-italic text-white/20">⚡</i> Реквизиты
          </span>
        </div>
      </div>
    </div>
  );
}

/* TaskForgeScene — app-режим: статичный кадр интерфейса таск-менеджера.
   Отличие от сайт-лупов: обёртка не скроллится (нет mini-scroll), вместо
   этого сценарная петля — таск перелетает Бэклог → В работе → Ревью
   (keyframes mini-fly-x), при «прилёте» вспыхивает тост (mini-pop). */

function TaskForgeScene() {
  const INDIGO = "#4f6ef7";
  const INK = "#1b2333";
  const INK2 = "#45506b";
  const INK3 = "#6b7488";
  const LINE = "#e2e7f2";
  const SLATE = "#94a3b8";

  const tagStyles: Record<string, { bg: string; fg: string }> = {
    front: { bg: "rgba(79,110,247,0.12)", fg: "#3d57d6" },
    back: { bg: "rgba(16,185,129,0.16)", fg: "#047857" },
    design: { bg: "rgba(245,158,11,0.16)", fg: "#b45309" },
    research: { bg: "rgba(168,85,247,0.15)", fg: "#7e22ce" },
  };

  const projects = [
    { dot: INDIGO, name: "Редизайн чекаута", n: "8", active: true },
    { dot: "#f59e0b", name: "Релиз биллинга", n: "5" },
    { dot: "#22c55e", name: "Контент-план", n: "3" },
    { dot: SLATE, name: "Онбординг клиентов", n: "2" },
  ];

  const feed = [
    { ava: "ПГ", bg: "#8b5cf6", text: "двигала «Оплата сплита» → В работе" },
    { ava: "АК", bg: "#0ea5e9", text: "закрыла «Правила клуба»" },
    { ava: "МД", bg: "#10b981", text: "добавил «Очистка кэша»" },
  ];

  const MiniTag = ({ tk, label }: { tk: string; label: string }) => {
    const c = tagStyles[tk];
    return (
      <span
        className="order-1 rounded-[1.5px] px-[2.5px] py-[0.5px] text-[2.2px] font-bold leading-[1.2] tracking-[0.02em]"
        style={{ backgroundColor: c.bg, color: c.fg }}
      >
        {label}
      </span>
    );
  };

  const MiniBar = ({ done, total, doneStyle = false }: { done: number; total: number; doneStyle?: boolean }) => {
    const pct = total ? Math.round((done / total) * 100) : 0;
    return (
      <span className="inline-flex items-center gap-[2px]" style={{ color: INK3 }}>
        <span className="h-[2.2px] w-[9px] overflow-hidden rounded-[1px] bg-[#e6ebf5]">
          <i
            className="block h-full rounded-[1px]"
            style={{
              width: `${pct}%`,
              background: doneStyle
                ? "#22c55e"
                : "linear-gradient(90deg,#5d7bff,#3d57d6)",
            }}
          />
        </span>
        <span className="font-mono text-[2.2px] leading-none">
          {done}/{total}
        </span>
      </span>
    );
  };

  const MiniAva = ({ txt, bg }: { txt: string; bg: string }) => (
    <span
      className="ml-auto grid h-[4.5px] w-[4.5px] place-items-center rounded-full text-[1.9px] font-bold text-white"
      style={{ backgroundColor: bg }}
    >
      {txt}
    </span>
  );

  const Card = ({
    title, tk, tagLabel, done, total, dl, dlToday = false,
    ava, avaBg, doneStyle = false, faint = false,
  }: {
    title: string; tk: string; tagLabel: string; done: number; total: number;
    dl?: string; dlToday?: boolean; ava: string; avaBg: string;
    doneStyle?: boolean; faint?: boolean;
  }) => (
    <div
      className={faint ? "opacity-45" : ""}
      style={{
        borderRadius: "2.5px",
        backgroundColor: "#ffffff",
        border: `0.5px solid ${LINE}`,
        boxShadow: "0 1px 2px rgba(23,34,61,0.05)",
        padding: "2.6% 3%",
      }}
    >
      <p className="text-[3px] font-semibold leading-[1.35]" style={{ color: INK }}>
        {title}
      </p>
      <div className="mt-[2.5%] flex items-center gap-[2.5px]">
        <MiniTag tk={tk} label={tagLabel} />
        {dlToday && (
          <span
            className="rounded-[1.5px] px-[2px] py-[0.5px] font-mono text-[2.1px] font-medium leading-[1.2]"
            style={{ backgroundColor: "rgba(245,158,11,0.14)", color: "#b45309" }}
          >
            сегодня
          </span>
        )}
        {dl && !dlToday && (
          <span className="ml-auto font-mono text-[2.1px] leading-none" style={{ color: INK3 }}>
            до {dl}
          </span>
        )}
        {(dlToday || dl) ? null : <span className="ml-auto" />}
      </div>
      <div className="mt-[3%] flex items-center gap-[2.5px]">
        <MiniBar done={done} total={total} doneStyle={doneStyle} />
        <MiniAva txt={ava} bg={avaBg} />
      </div>
    </div>
  );

  const col = (title: string, dot: string, count: string, children: ReactNode) => (
    <section
      className="flex h-full flex-col"
      style={{
        borderRadius: "3px",
        backgroundColor: "rgba(233,237,246,0.55)",
        border: "0.5px solid rgba(226,231,242,0.9)",
        padding: "2.4% 0.95%",
      }}
    >
      <header className="mb-[2%] flex items-center gap-[2.5px] px-[1.2%]">
        <i className="h-[2.4px] w-[2.4px] rounded-full" style={{ backgroundColor: dot }} />
        <h2 className="text-[3px] font-bold tracking-[0.01em]" style={{ color: INK }}>
          {title}
        </h2>
        <span
          className="ml-auto rounded-full px-[2px] font-mono text-[2.2px] leading-[1.5]"
          style={{ backgroundColor: "rgba(27,35,51,0.06)", color: INK3 }}
        >
          {count}
        </span>
      </header>
      <div className="flex min-h-0 flex-col gap-[2.4%] overflow-hidden">{children}</div>
    </section>
  );

  return (
    <div
      className="flex h-full w-full flex-col overflow-hidden"
      style={{ backgroundColor: "#eef1f7", color: INK }}
    >
      {/* Топбар */}
      <div
        className="flex flex-none items-center gap-[4px] bg-white px-[2.4%]"
        style={{ borderBottom: `0.5px solid ${LINE}`, paddingTop: "1.9%", paddingBottom: "1.9%" }}
      >
        <span
          className="grid h-[6.5px] w-[6.5px] place-items-center rounded-[1.5px] font-mono text-[2.6px] font-bold text-white"
          style={{ background: "linear-gradient(135deg,#5d7bff,#3d57d6)" }}
        >
          TF
        </span>
        <span className="text-[3.6px] font-extrabold tracking-[0.05em]" style={{ color: INK }}>
          TASKFORGE
        </span>
        <span style={{ color: "#d3d9ea" }}>/</span>
        <span className="text-[2.7px]" style={{ color: INK3 }}>
          Нордсофт
        </span>

        <div
          className="ml-[4%] flex max-w-[30%] flex-1 items-center gap-[3px]"
          style={{
            border: `0.5px solid ${LINE}`,
            borderRadius: "2.5px",
            backgroundColor: "#f9fafd",
            padding: "0.9% 2.4%",
          }}
        >
          <span className="text-[3px]" style={{ color: SLATE }}>
            ⌕
          </span>
          <span className="text-[2.7px]" style={{ color: INK3 }}>
            Поиск по таскам…
          </span>
          <span
            className="ml-auto rounded-[1px] px-[2px] font-mono text-[2.2px] leading-[1.6]"
            style={{ border: `0.5px solid ${LINE}`, backgroundColor: "#fff", color: INK3 }}
          >
            /
          </span>
        </div>

        <div className="ml-auto flex items-center gap-[5px]">
          <span className="flex items-center gap-[2px]">
            <i
              className="mini-blink block h-[2.4px] w-[2.4px] rounded-full"
              style={{ backgroundColor: "#22c55e" }}
            />
            <span className="text-[2.6px] font-semibold" style={{ color: INK2 }}>
              2 в сети
            </span>
          </span>
          <span className="flex">
            <span
              className="grid h-[6.5px] w-[6.5px] place-items-center rounded-full border text-[2.1px] font-bold text-white"
              style={{ backgroundColor: "#0ea5e9", borderColor: "#fff", marginLeft: "-2px" }}
            >
              АК
            </span>
            <span
              className="grid h-[6.5px] w-[6.5px] place-items-center rounded-full border text-[2.1px] font-bold text-white"
              style={{ backgroundColor: "#8b5cf6", borderColor: "#fff", marginLeft: "-2px" }}
            >
              ПГ
            </span>
            <span
              className="grid h-[6.5px] w-[6.5px] place-items-center rounded-full border text-[2.1px] font-bold text-white"
              style={{ backgroundColor: "#10b981", borderColor: "#fff", marginLeft: "-2px" }}
            >
              МД
            </span>
            <span
              className="grid h-[6.5px] w-[6.5px] place-items-center rounded-full border text-[2.1px] font-bold"
              style={{ backgroundColor: "#cbd5e1", borderColor: "#fff", marginLeft: "-2px", color: INK2 }}
            >
              +2
            </span>
          </span>
          <span
            className="rounded-[2px] px-[3.5px] py-[1.2%] text-[2.7px] font-bold text-white"
            style={{
              background: "linear-gradient(135deg,#5d7bff,#3d57d6)",
              boxShadow: "0 1.5px 3px -1px rgba(79,110,247,0.55)",
            }}
          >
            + Задача
          </span>
        </div>
      </div>

      {/* Рабочая зона */}
      <div className="relative flex min-h-0 flex-1">
        {/* Сайдбар */}
        <aside
          className="flex w-[23%] flex-none flex-col gap-[4.5%] px-[2.6%]"
          style={{ borderRight: `0.5px solid ${LINE}`, backgroundColor: "#f9fafd", paddingTop: "3%", paddingBottom: "3%" }}
        >
          <div>
            <p
              className="mb-[1.6%] font-mono text-[2px] font-medium uppercase leading-[1.4] tracking-[0.2em]"
              style={{ color: INK3 }}
            >
              проекты
            </p>
            {projects.map((p) => (
              <div
                key={p.name}
                className="mb-[1.2%] flex items-center gap-[2.5px] rounded-[2px] px-[2px] py-[0.9%]"
                style={
                  p.active
                    ? { backgroundColor: "rgba(79,110,247,0.1)", color: "#3d57d6" }
                    : { color: INK2 }
                }
              >
                <i className="h-[2.4px] w-[2.4px] flex-none rounded-full" style={{ backgroundColor: p.dot }} />
                <span
                  className={`flex-1 truncate text-[2.7px] ${p.active ? "font-semibold" : ""}`}
                >
                  {p.name}
                </span>
                <span className="font-mono text-[2.2px]" style={p.active ? undefined : { color: INK3 }}>
                  {p.n}
                </span>
              </div>
            ))}
          </div>

          <div>
            <p
              className="mb-[1.6%] font-mono text-[2px] font-medium uppercase leading-[1.4] tracking-[0.2em]"
              style={{ color: INK3 }}
            >
              спринт 14
            </p>
            <div className="h-[3px] overflow-hidden rounded-[1.5px] bg-[#e6ebf5]">
              <i
                className="block h-full w-[62%] rounded-[1.5px]"
                style={{ background: "linear-gradient(90deg,#5d7bff,#3d57d6)" }}
              />
            </div>
            <p className="mt-[1.4%] font-mono text-[2.1px]" style={{ color: INK3 }}>
              13/21 · дедлайн 24.11
            </p>
          </div>

          <div
            className="mt-auto rounded-[2.5px] p-[6%]"
            style={{ border: `0.5px solid ${LINE}`, backgroundColor: "#fff", color: INK2 }}
          >
            <p
              className="mb-[4%] font-mono text-[1.9px] uppercase leading-[1.4] tracking-[0.2em]"
              style={{ color: INK3 }}
            >
              ритм недели
            </p>
            <p className="text-[2.6px] leading-[1.6]">
              <b className="font-mono font-bold" style={{ color: INK }}>
                21
              </b>{" "}
              таск закрыт
            </p>
            <p className="text-[2.6px] leading-[1.6]">
              <b className="font-mono font-bold" style={{ color: INK }}>
                4
              </b>{" "}
              созвона вместо 11
            </p>
            <span
              className="mt-[3%] inline-block rounded-full px-[3px] py-[0.5px] font-mono text-[2px] font-medium"
              style={{ backgroundColor: "rgba(34,197,94,0.12)", color: "#15803d" }}
            >
              −50% синхронизаций
            </span>
          </div>
        </aside>

        {/* Доска */}
        <div className="relative min-w-0 flex-1 px-[1.9%]" style={{ paddingTop: "2.4%", paddingBottom: "2.4%" }}>
          <div className="mb-[2.4%] flex items-start justify-between gap-[4px]">
            <div>
              <p className="text-[4.6px] font-bold leading-tight" style={{ color: INK }}>
                Редизайн чекаута
              </p>
              <p className="mt-[0.6%] font-mono text-[2.2px]" style={{ color: INK3 }}>
                спринт 14 · 13 из 21 • обновляется в реальном времени
              </p>
            </div>
            <div className="flex items-center gap-[2.5px]">
              <span
                className="rounded-full px-[3px] py-[0.5px] text-[2.3px] font-semibold text-white"
                style={{ backgroundColor: INDIGO }}
              >
                Все
              </span>
              <span
                className="rounded-full px-[3px] py-[0.5px] text-[2.3px] font-medium"
                style={{ border: `0.5px solid ${LINE}`, backgroundColor: "#fff", color: INK2 }}
              >
                Мои
              </span>
              <span
                className="rounded-full px-[3px] py-[0.5px] text-[2.3px] font-medium"
                style={{ border: `0.5px solid ${LINE}`, backgroundColor: "#fff", color: INK2 }}
              >
                Дедлайн
              </span>
            </div>
          </div>

          <div className="grid h-[88%] grid-cols-3 gap-[2.2%] overflow-hidden">
            {col(
              "Бэклог",
              SLATE,
              "3",
              <>
                <Card title="Показать итоговый экран оплаты" tk="design" tagLabel="Дизайн" done={2} total={4} ava="ПГ" avaBg="#8b5cf6" />
                <Card title="Очистка кэша корзины" tk="back" tagLabel="Бэк" done={0} total={3} dl="12.11" ava="МД" avaBg="#10b981" />
                <Card title="Юзабил-сессия с покупателями" tk="research" tagLabel="Ресёрч" done={1} total={2} dl="14.11" ava="АК" avaBg="#0ea5e9" faint />
              </>,
            )}
            {col(
              "В работе",
              INDIGO,
              "3",
              <>
                <Card title="Оплата сплита — мобильная вёрстка" tk="front" tagLabel="Фронт" done={3} total={6} dlToday ava="ТЫ" avaBg="#4f6ef7" />
                <Card title="Карточка таска в оверлее" tk="design" tagLabel="Дизайн" done={2} total={5} dl="11.11" ava="ПГ" avaBg="#8b5cf6" />
                <Card title="Live-статусы без перезагрузки" tk="front" tagLabel="Фронт" done={4} total={7} dl="12.11" ava="ТЫ" avaBg="#4f6ef7" faint />
              </>,
            )}
            {col(
              "Ревью",
              "#22c55e",
              "2",
              <>
                <Card title="Доска для релиза биллинга" tk="front" tagLabel="Фронт" done={3} total={3} doneStyle ava="АК" avaBg="#0ea5e9" />
                <Card title="Тон нижнего меню" tk="design" tagLabel="Дизайн" done={2} total={2} doneStyle dlToday ava="АК" avaBg="#0ea5e9" />
              </>,
            )}
          </div>

          {/* Сценарная петля: таск летит Бэклог → В работе → Ревью */}
          <div
            className="mini-fly-x absolute"
            style={{
              left: "1.15%",
              top: "26%",
              width: "31.4%",
              animationDuration: "9s",
              animationDelay: "0s",
              willChange: "transform, opacity",
            }}
          >
            <div
              style={{
                borderRadius: "3px",
                backgroundColor: "#ffffff",
                border: "0.5px solid rgba(212,217,234,1)",
                boxShadow: "0 5px 12px -4px rgba(23,34,61,0.28), 0 0 0 0.5px rgba(79,110,247,0.35)",
                padding: "2.8% 3.2%",
              }}
            >
              <p className="text-[3px] font-semibold leading-[1.35]" style={{ color: INK }}>
                Сбор отзывов после оплаты
              </p>
              <div className="mt-[2.5%] flex items-center gap-[2.5px]">
                <MiniTag tk="design" label="Дизайн" />
              </div>
              <div className="mt-[3%] flex items-center gap-[2.5px]">
                <MiniBar done={1} total={3} />
                <MiniAva txt="ПГ" bg="#8b5cf6" />
              </div>
            </div>
          </div>

          {/* Тост вспыхивает при «прилёте» таска */}
          <div
            className="mini-pop absolute flex items-center gap-[3px]"
            style={{
              right: "1.9%",
              top: "8%",
              animationDuration: "9s",
              animationDelay: "0s",
              borderRadius: "3px",
              backgroundColor: "#101728",
              color: "#eef1fb",
              padding: "1.6% 2.8%",
              boxShadow: "0 4px 10px -2px rgba(16,23,40,0.45)",
              willChange: "transform, opacity",
            }}
          >
            <i className="h-[2.2px] w-[2.2px] rounded-full" style={{ backgroundColor: INDIGO }} />
            <span className="text-[2.5px] font-medium">Полина двигала таск → В работе</span>
          </div>
        </div>

        {/* Правая панель */}
        <aside
          className="flex w-[25%] flex-none flex-col gap-[4%] px-[2%]"
          style={{ borderLeft: `0.5px solid ${LINE}`, backgroundColor: "#f9fafd", paddingTop: "3%", paddingBottom: "3%" }}
        >
          <div
            className="flex-none overflow-hidden"
            style={{ border: `0.5px solid ${LINE}`, borderRadius: "3px", backgroundColor: "#fff" }}
          >
            <p
              className="flex items-center justify-between px-[7%] py-[3.6%]"
              style={{ borderBottom: `0.5px solid ${LINE}` }}
            >
              <span className="text-[2.9px] font-bold" style={{ color: INK }}>
                Активность
              </span>
              <span className="flex items-center gap-[2px] font-mono text-[2px]" style={{ color: INK3 }}>
                <i
                  className="mini-blink block h-[2px] w-[2px] rounded-full"
                  style={{ backgroundColor: "#22c55e" }}
                />
                ws · live
              </span>
            </p>
            {feed.map((f, idx) => (
              <p
                key={idx}
                className="flex items-start gap-[3px] px-[7%] py-[2.2%]"
                style={idx < feed.length - 1 ? { borderBottom: `0.5px solid ${LINE}` } : undefined}
              >
                <span
                  className="mt-[0.5px] grid h-[4px] w-[4px] flex-none place-items-center rounded-full text-[1.8px] font-bold text-white"
                  style={{ backgroundColor: f.bg }}
                >
                  {f.ava}
                </span>
                <span className="flex-1 text-[2.5px] leading-[1.45]" style={{ color: INK2 }}>
                  {f.text}
                </span>
              </p>
            ))}
          </div>

          <div
            className="flex min-h-0 flex-1 flex-col overflow-hidden"
            style={{ border: `0.5px solid ${LINE}`, borderRadius: "3px", backgroundColor: "#fff" }}
          >
            <p className="flex items-center justify-between px-[7%] py-[3.6%]" style={{ borderBottom: `0.5px solid ${LINE}` }}>
              <span className="text-[2.9px] font-bold" style={{ color: INK }}>
                Комментарии
              </span>
              <span className="text-[2.1px]" style={{ color: "#3d57d6" }}>
                Полина печатает
              </span>
            </p>
            <div className="flex flex-col gap-[2.4%] px-[7%]" style={{ paddingTop: "4%", paddingBottom: "4%" }}>
              <div className="flex items-start gap-[3px]">
                <span
                  className="mt-[0.5px] grid h-[4.5px] w-[4.5px] flex-none place-items-center rounded-full text-[1.9px] font-bold text-white"
                  style={{ backgroundColor: "#0ea5e9" }}
                >
                  АК
                </span>
                <div className="min-w-0">
                  <p className="text-[2px]" style={{ color: INK3 }}>
                    Аня · <span className="font-mono">10:42</span>
                  </p>
                  <p
                    className="mt-[1px] text-[2.5px] leading-[1.5]"
                    style={{
                      backgroundColor: "#f9fafd",
                      border: `0.5px solid ${LINE}`,
                      borderRadius: "2px 2px 2px 1px",
                      padding: "2.5% 4%",
                      color: INK,
                    }}
                  >
                    Открою сплит-вёрстку вечером — посмотрите, кто успевает.
                  </p>
                </div>
              </div>
              <div className="flex flex-row-reverse items-start gap-[3px]">
                <span
                  className="mt-[0.5px] grid h-[4.5px] w-[4.5px] flex-none place-items-center rounded-full text-[1.9px] font-bold text-white"
                  style={{ backgroundColor: INDIGO }}
                >
                  ТЫ
                </span>
                <div className="min-w-0">
                  <p className="text-right text-[2px]" style={{ color: INK3 }}>
                    Ты · <span className="font-mono">10:51</span>
                  </p>
                  <p
                    className="mt-[1px] text-[2.5px] leading-[1.5]"
                    style={{
                      backgroundColor: "rgba(79,110,247,0.1)",
                      border: "0.5px solid rgba(79,110,247,0.28)",
                      borderRadius: "2px 2px 1px 2px",
                      padding: "2.5% 4%",
                      color: INK,
                    }}
                  >
                    Успею к четвергу. Дедлайн держим.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

/* StockEyeScene — app-режим: статичный кадр дашборда аналитики.
   Петля: линия графика дорисовывается (keyframes mini-draw,
   pathLength=100), строка заказа влетает в ленту (mini-fly-y),
   тост вспыхивает (mini-pop) — без скролла страницы. */

function StockEyeScene() {
  const INK = "#e6edf9";
  const INK2 = "#9fb0cc";
  const INK3 = "#64789c";
  const LINE = "rgba(148,180,255,0.13)";
  const TEAL = "#2dd4bf";
  const BLUE = "#38bdf8";
  const PANEL = "#111d33";

  const kpis = [
    { label: "Продажи", value: "15 526 400 ₽", delta: "↑ +9,7%", up: true },
    { label: "Заказы", value: "812", delta: "↑ +41", up: true },
    { label: "Средний чек", value: "19 122 ₽", delta: "↑ +2,2%", up: true },
    { label: "Остаток", value: "18 540 шт.", delta: "! 214 ниже мин.", up: false },
  ];

  const cats = [
    { name: "Напитки", w: "34%", val: "34%" },
    { name: "Снеки", w: "27%", val: "27%" },
    { name: "Быт. химия", w: "22%", val: "22%" },
    { name: "Кондитерское", w: "17%", val: "17%" },
  ];

  const feed = [
    { id: "#4820", name: "Печенье «Овсяное» × 30", sum: "2 880 ₽", time: "14:31" },
    { id: "#4819", name: "Кофе зерновой × 6", sum: "11 340 ₽", time: "14:28" },
  ];
  const flyRow = { id: "#4821", name: "Чипсы «Кукурузные» × 40", sum: "12 400 ₽", time: "сейчас" };

  const panelHead = (title: string, right: string) => (
    <p
      className="flex flex-none items-center justify-between px-[4.5%]"
      style={{ borderBottom: `0.5px solid ${LINE}`, paddingTop: "2.2%", paddingBottom: "2.2%" }}
    >
      <span className="text-[2.9px] font-bold" style={{ color: INK }}>
        {title}
      </span>
      <span className="font-mono text-[2px]" style={{ color: INK3 }}>
        {right}
      </span>
    </p>
  );

  const kpi = (label: string, value: string, delta: string, up: boolean) => (
    <div
      key={label}
      className="flex flex-col"
      style={{
        borderRadius: "3px",
        backgroundColor: PANEL,
        border: `0.5px solid ${LINE}`,
        padding: "2.4% 4.5%",
        boxShadow: "0 2px 6px -2px rgba(2,8,20,0.8)",
      }}
    >
      <span
        className="font-mono uppercase leading-[1.4] tracking-[0.14em]"
        style={{ color: INK3, fontSize: "1.9px" }}
      >
        {label}
      </span>
      <span
        className="mt-[1%] font-mono font-bold leading-tight"
        style={{ color: INK, fontSize: "4.6px", fontVariantNumeric: "tabular-nums" }}
      >
        {value}
      </span>
      <span
        className="mt-[1.4%] flex items-center gap-[2px] font-mono text-[2px] leading-none"
        style={{ color: up ? "#34d399" : "#fbbf24" }}
      >
        {delta}
      </span>
    </div>
  );

  const feedRow = (f: { id: string; name: string; sum: string; time: string }, extraClass = "") => (
    <div key={f.id} className={`flex flex-none items-center gap-[4px] px-[4.5%] ${extraClass}`} style={{ paddingTop: "1.6%", paddingBottom: "1.6%" }}>
      <span
        className="flex-none rounded-[1.5px] px-[2px] py-[0.4px] font-mono text-[2px] font-bold leading-[1.5]"
        style={{ backgroundColor: "rgba(45,212,191,0.1)", color: TEAL }}
      >
        {f.id}
      </span>
      <span className="min-w-0 flex-1 truncate text-[2.4px] leading-[1.3]" style={{ color: INK2 }}>
        {f.name}
      </span>
      <span className="flex-none font-mono text-[2.2px] font-bold leading-[1.3]" style={{ color: INK }}>
        {f.sum}
      </span>
      <span className="w-[9px] flex-none text-right font-mono text-[1.8px] leading-[1.3]" style={{ color: INK3 }}>
        {f.time}
      </span>
    </div>
  );

  return (
    <div
      className="flex h-full w-full flex-col overflow-hidden"
      style={{ backgroundColor: "#0c1424", color: INK }}
    >
      {/* Топбар */}
      <div
        className="flex flex-none items-center gap-[5px] px-[2.4%]"
        style={{ borderBottom: `0.5px solid ${LINE}`, backgroundColor: "#0f1a2e", paddingTop: "1.9%", paddingBottom: "1.9%" }}
      >
        <span
          className="grid h-[6.5px] w-[6.5px] place-items-center rounded-[1.5px] font-mono text-[2.6px] font-bold"
          style={{ background: "linear-gradient(135deg,#2dd4bf,#0e9488)", color: "#06201c" }}
        >
          SE
        </span>
        <span className="text-[3.6px] font-extrabold tracking-[0.05em]" style={{ color: INK }}>
          STOCKEYE
        </span>
        <span style={{ color: "rgba(148,180,255,0.22)" }}>/</span>
        <span className="text-[2.7px]" style={{ color: INK3 }}>
          Склад-Сервис · продажи
        </span>

        <div
          className="ml-[3.5%] flex items-center gap-[2px] rounded-[2.5px] px-[2px] py-[0.5%]"
          style={{ border: `0.5px solid ${LINE}`, backgroundColor: "#0f1a2e" }}
        >
          {["День", "Неделя", "Месяц"].map((p, i) => (
            <span
              key={p}
              className="rounded-[1.5px] px-[3px] py-[0.4px] text-[2.3px] font-medium leading-[1.5]"
              style={
                i === 1
                  ? { backgroundColor: "rgba(45,212,191,0.14)", color: TEAL, boxShadow: "inset 0 0 0 0.5px rgba(45,212,191,0.35)" }
                  : { color: INK2 }
              }
            >
              {p}
            </span>
          ))}
        </div>

        <div className="ml-auto flex items-center gap-[5px]">
          <span className="flex items-center gap-[2px]">
            <i
              className="mini-blink block h-[2.4px] w-[2.4px] rounded-full"
              style={{ backgroundColor: "#34d399" }}
            />
            <span className="font-mono text-[2.2px]" style={{ color: INK2 }}>
              ws · live
            </span>
          </span>
          <span
            className="rounded-[2.5px] px-[3.5px] py-[1.2%] text-[2.7px] font-bold"
            style={{
              background: "linear-gradient(135deg,#2dd4bf,#0e9488)",
              color: "#06201c",
              boxShadow: "0 1.5px 3px -1px rgba(45,212,191,0.6)",
            }}
          >
            Экспорт в Excel
          </span>
        </div>
      </div>

      {/* KPI */}
      <div className="grid flex-none grid-cols-4 gap-[2%] px-[2.4%]" style={{ paddingTop: "2.2%", paddingBottom: "2.2%" }}>
        {kpis.map((k) => kpi(k.label, k.value, k.delta, k.up))}
      </div>

      {/* График + лента */}
      <div className="flex min-h-0 flex-1 gap-[2%] px-[2.4%]">
        <section
          className="relative flex min-w-0 flex-1 flex-col overflow-hidden"
          style={{ borderRadius: "3px", backgroundColor: PANEL, border: `0.5px solid ${LINE}` }}
        >
          {panelHead("Продажи", "Пн–Вс · 15,5 млн ₽")}
          <div className="relative min-h-0 flex-1" style={{ padding: "2% 3%" }}>
            <svg viewBox="0 0 120 44" preserveAspectRatio="none" className="h-full w-full">
              <defs>
                <linearGradient id="seMiniArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="rgba(45,212,191,0.32)" />
                  <stop offset="100%" stopColor="rgba(45,212,191,0)" />
                </linearGradient>
              </defs>
              <path
                d="M3,20.1 L21.7,23.5 L40.3,18.9 L59,20.2 L77.7,16.6 L96.3,7.7 L115,10.5 L115,39 L3,39 Z"
                fill="url(#seMiniArea)"
              />
              <path
                className="mini-draw"
                d="M3,20.1 L21.7,23.5 L40.3,18.9 L59,20.2 L77.7,16.6 L96.3,7.7 L115,10.5"
                fill="none"
                stroke={TEAL}
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                pathLength={100}
                strokeDasharray={100}
                style={{
                  animationDuration: "9s",
                  animationDelay: "0s",
                  willChange: "stroke-dashoffset, opacity",
                  filter: "drop-shadow(0 1px 2px rgba(45,212,191,0.45))",
                }}
              />
              <circle cx="115" cy="10.5" r="1.7" fill={TEAL} className="mini-pulse" style={{ animationDelay: "0s" }} />
            </svg>

            {/* Тост вспыхивает в фазе петли */}
            <div
              className="mini-pop absolute flex items-center gap-[3px]"
              style={{
                right: "3%",
                top: "6%",
                animationDuration: "9s",
                animationDelay: "0s",
                borderRadius: "2.5px",
                backgroundColor: "#0a1120",
                border: "0.5px solid rgba(148,180,255,0.22)",
                color: INK,
                padding: "1.4% 2.6%",
                boxShadow: "0 3px 8px -2px rgba(2,8,20,0.9)",
                willChange: "transform, opacity",
              }}
            >
              <i className="h-[2px] w-[2px] rounded-full" style={{ backgroundColor: TEAL }} />
              <span className="text-[2.4px] font-medium">Заказ #4821 · 12 400 ₽</span>
            </div>
          </div>
        </section>

        <section
          className="flex w-[34%] flex-none flex-col overflow-hidden"
          style={{ borderRadius: "3px", backgroundColor: PANEL, border: `0.5px solid ${LINE}` }}
        >
          {panelHead("Заказы онлайн", "ws · live")}
          {feed.map((f) => feedRow(f))}
          {/* строка влетает сверху в фазе петли */}
          <div className="flex flex-none flex-col" style={{ position: "relative", minHeight: "8px" }}>
            <div
              className="mini-fly-y absolute"
              style={{
                left: 0,
                right: 0,
                top: 0,
                animationDuration: "9s",
                animationDelay: "0s",
                willChange: "transform, opacity",
              }}
            >
              {feedRow(flyRow)}
            </div>
          </div>
          <p
            className="mt-auto flex-none px-[4.5%] font-mono text-[1.8px]"
            style={{ borderTop: `0.5px solid ${LINE}`, paddingTop: "1.8%", paddingBottom: "2%", color: INK3 }}
          >
            каждый заказ сам попадает в сводки
          </p>
        </section>
      </div>

      {/* Низ: категории + топ */}
      <div className="grid flex-none grid-cols-2 gap-[2%] px-[2.4%]" style={{ paddingTop: "2.2%", paddingBottom: "2.4%" }}>
        <section
          className="flex flex-col overflow-hidden"
          style={{ borderRadius: "3px", backgroundColor: PANEL, border: `0.5px solid ${LINE}` }}
        >
          {panelHead("Категории", "доля продаж")}
          <div className="flex flex-col gap-[2.2%]" style={{ padding: "3% 4.5% 3.5%" }}>
            {cats.map((c) => (
              <div key={c.name} className="flex items-center gap-[4px]">
                <span className="w-[16%] flex-none truncate text-[2.3px]" style={{ color: INK2 }}>
                  {c.name}
                </span>
                <span className="h-[2.6px] flex-1 overflow-hidden rounded-[1.5px]" style={{ backgroundColor: "rgba(148,180,255,0.1)" }}>
                  <i
                    className="block h-full rounded-[1.5px]"
                    style={{ width: c.w, background: `linear-gradient(90deg, ${BLUE}, ${TEAL})` }}
                  />
                </span>
                <span className="w-[6%] flex-none text-right font-mono text-[2px]" style={{ color: INK3 }}>
                  {c.val}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section
          className="flex flex-col overflow-hidden"
          style={{ borderRadius: "3px", backgroundColor: PANEL, border: `0.5px solid ${LINE}` }}
        >
          {panelHead("Топ товаров", "шт. за период")}
          <div className="flex flex-col gap-[1.8%]" style={{ padding: "3% 4.5% 3.5%" }}>
            {[
              ["1", "Вода «Горная» 0,5 л", "100%", "1 240"],
              ["2", "Чипсы «Кукурузные» 150 г", "79%", "986"],
              ["3", "Кофе зерновой 1 кг", "60%", "742"],
            ].map(([rank, name, w, val]) => (
              <div key={rank} className="flex items-center gap-[4px]">
                <span
                  className="grid h-[4.4px] w-[4.4px] flex-none place-items-center rounded-[1.5px] font-mono text-[1.9px] font-bold"
                  style={rank === "1" ? { backgroundColor: "rgba(45,212,191,0.16)", color: TEAL } : { backgroundColor: "rgba(56,189,248,0.12)", color: BLUE }}
                >
                  {rank}
                </span>
                <span className="w-[34%] flex-none truncate text-[2.3px]" style={{ color: INK2 }}>
                  {name}
                </span>
                <span className="h-[2.2px] flex-1 overflow-hidden rounded-[1.5px]" style={{ backgroundColor: "rgba(148,180,255,0.1)" }}>
                  <i
                    className="block h-full rounded-[1.5px]"
                    style={{ width: w, background: `linear-gradient(90deg, rgba(56,189,248,0.85), ${TEAL})` }}
                  />
                </span>
                <span className="w-[8%] flex-none text-right font-mono text-[2px]" style={{ color: INK2 }}>
                  {val}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

/* BookShelfScene — app-режим: статичный кадр каталога библиотеки.
   Петля: луч скана проезжает по ISBN-зоне (keyframes mini-scan,
   фазы 14–26%), обложка «Граф Монте-Кристо» влетает на свободный
   слот полки «Прочитано» (mini-fly-shelf, 28–36%), тост подтверждает
   внесение (mini-pop) — без скролла страницы. */

function BookShelfScene() {
  const INK = "#ece3d0";
  const INK2 = "#b9ad97";
  const INK3 = "#8a957f";
  const LINE = "rgba(236,227,208,0.13)";
  const LINE2 = "rgba(236,227,208,0.24)";
  const PANEL = "#163027";
  const PANEL2 = "#132a22";
  const COPPER = "#d08b5b";

  const readingBooks = [
    { t: "Мастер и Маргарита", c1: "#7a2f2f", c2: "#47191b" },
    { t: "Остров сокровищ", c1: "#1f4459", c2: "#132b3a" },
    { t: "Сто лет одиночества", c1: "#4f5c2f", c2: "#2f3a1c" },
    { t: "Отцы и дети", c1: "#3a352f", c2: "#241f1a" },
  ];
  const readBooks = [
    { t: "Преступление и наказание", c1: "#5c1f2f", c2: "#38121c" },
    { t: "Война и мир", c1: "#22304f", c2: "#141c30" },
    { t: "Три товарища", c1: "#1f4a3d", c2: "#12312a" },
    { t: "Триумфальная арка", c1: "#8a4a2f", c2: "#572c1c" },
    { t: "Мартин Иден", c1: "#2f3a5c", c2: "#1c2340" },
    { t: "Собачье сердце", c1: "#2f5c5c", c2: "#1c3838" },
  ];
  const wishBooks = [
    { t: "Улисс", c1: "#2f3a5c", c2: "#1c2340" },
    { t: "Шум и ярость", c1: "#8a4a2f", c2: "#572c1c" },
    { t: "Игра в бисер", c1: "#4f5c2f", c2: "#2f3a1c" },
    { t: "Зима тревоги нашей", c1: "#7a2f2f", c2: "#47191b" },
  ];
  const flyBook = { t: "Граф Монте-Кристо", c1: "#7a2f2f", c2: "#47191b" };

  const cover = (b: { t: string; c1: string; c2: string }, badge = false, extraClass = "") => (
    <span
      key={b.t}
      className={`relative flex flex-none flex-col overflow-hidden ${extraClass}`}
      style={{
        width: "9.5px",
        aspectRatio: "2 / 3",
        borderRadius: "0.5px 1px 1px 0.5px",
        background: `linear-gradient(160deg, ${b.c1}, ${b.c2})`,
        boxShadow:
          "inset 1.2px 0 1.5px -1px rgba(0,0,0,0.55), inset -0.4px 0 0 rgba(255,255,255,0.08), 0 1px 2px -0.5px rgba(4,12,9,0.8)",
        padding: "1px 1px 0.8px 1.7px",
      }}
    >
      <i
        className="absolute"
        style={{ left: "1.1px", top: "0.8px", bottom: "0.8px", width: "0.4px", background: "rgba(236,227,208,0.4)" }}
      />
      <span
        style={{
          fontFamily: "Georgia, serif",
          fontSize: "1.9px",
          lineHeight: 1.22,
          fontWeight: 700,
          letterSpacing: "0.02em",
          textTransform: "uppercase",
          color: "rgba(246,240,226,0.95)",
          textShadow: "0 0.5px 1px rgba(0,0,0,0.5)",
          overflow: "hidden",
          display: "-webkit-box",
          WebkitLineClamp: 4,
          WebkitBoxOrient: "vertical",
        }}
      >
        {b.t}
      </span>
      {badge ? (
        <span
          className="absolute font-mono font-bold uppercase"
          style={{
            top: "0.6px",
            right: "0.6px",
            padding: "0.3px 1px",
            borderRadius: "1px",
            fontSize: "1.5px",
            letterSpacing: "0.06em",
            backgroundColor: "rgba(16,35,28,0.72)",
            color: COPPER,
            border: "0.4px solid rgba(208,139,91,0.55)",
          }}
        >
          Читаю
        </span>
      ) : null}
    </span>
  );

  const shelf = (title: string, note: string, books: { t: string; c1: string; c2: string }[], withBadge = false) => (
    <section className="flex flex-none flex-col">
      <div className="flex items-baseline justify-between px-[0.4%]" style={{ marginBottom: "1.4%" }}>
        <span className="text-[2.6px] font-bold" style={{ color: INK }}>
          {title}
        </span>
        <span className="font-mono text-[1.9px]" style={{ color: INK3 }}>
          {note}
        </span>
      </div>
      <div className="flex items-end gap-[1.7%]">
        {books.map((b) => cover(b, withBadge))}
        {title === "Прочитано" ? (
          /* свободный слот: сюда влетает отсканированная обложка */
          <span
            className="relative flex flex-none items-center justify-center"
            style={{
              width: "9.5px",
              aspectRatio: "2 / 3",
              borderRadius: "0.5px 1px 1px 0.5px",
              border: `0.5px dashed rgba(236,227,208,0.3)`,
              color: INK3,
              fontFamily: "var(--font-mono)",
              fontSize: "2.2px",
            }}
          >
            +
            <span
              className="mini-fly-shelf absolute"
              style={{ inset: 0, animationDuration: "9s", willChange: "transform, opacity" }}
            >
              {cover(flyBook)}
            </span>
          </span>
        ) : null}
      </div>
      <i
        style={{
          display: "block",
          height: "1.6px",
          marginTop: "-0.6px",
          borderRadius: "0.5px",
          background: "linear-gradient(180deg,#6b4a2f,#4a3320)",
          boxShadow: "0 1px 2px -0.5px rgba(0,0,0,0.7), inset 0 0.5px 0 rgba(236,227,208,0.18)",
        }}
      />
    </section>
  );

  return (
    <div
      className="relative flex h-full w-full flex-col overflow-hidden"
      style={{ backgroundColor: "#10231c", color: INK }}
    >
      {/* Топбар */}
      <div
        className="flex flex-none items-center gap-[4px] px-[2.4%]"
        style={{ borderBottom: `0.5px solid ${LINE}`, backgroundColor: PANEL2, paddingTop: "1.9%", paddingBottom: "1.9%" }}
      >
        <span
          className="grid h-[6px] w-[6px] flex-none place-items-center rounded-[1.5px] font-mono text-[2.4px] font-bold"
          style={{ background: "linear-gradient(135deg,#d08b5b,#a5653a)", color: "#241108" }}
        >
          BS
        </span>
        <span className="text-[3.4px] font-extrabold tracking-[0.05em]" style={{ color: INK }}>
          BOOKSHELF
        </span>
        <span style={{ color: "rgba(236,227,208,0.22)" }}>/</span>
        <span className="text-[2.6px]" style={{ color: INK3 }}>
          Коллекция М. Ветрова · <b className="font-mono font-bold" style={{ color: INK2 }}>1 043</b> тома
        </span>

        <span
          className="ml-[2.5%] flex items-center gap-[2.5px] rounded-[2.5px] px-[3px] py-[0.5%]"
          style={{ border: `0.5px solid ${LINE}`, backgroundColor: PANEL2, width: "18%" }}
        >
          <span style={{ color: INK3, fontSize: "2.6px" }}>⌕</span>
          <span className="truncate text-[2.3px]" style={{ color: INK3 }}>
            Книга или автор…
          </span>
          <span
            className="ml-auto flex-none rounded-[1px] px-[1.5px] font-mono text-[1.9px]"
            style={{ border: `0.5px solid ${LINE}`, color: INK3 }}
          >
            /
          </span>
        </span>

        <div className="ml-auto flex flex-none items-center gap-[4px]">
          <span
            className="rounded-[2.5px] px-[3.5px] py-[1%] text-[2.6px] font-bold"
            style={{
              border: "0.5px solid rgba(208,139,91,0.5)",
              backgroundColor: "rgba(208,139,91,0.14)",
              color: COPPER,
            }}
          >
            Скан ISBN
          </span>
          <span
            className="grid h-[5.5px] w-[5.5px] place-items-center rounded-full text-[2px] font-bold"
            style={{ backgroundColor: "#3d5a4c", border: `0.5px solid ${LINE2}` }}
          >
            МВ
          </span>
        </div>
      </div>

      {/* Тело: полки + правая колонка */}
      <div className="flex min-h-0 flex-1">
        <div className="flex min-w-0 flex-1 flex-col gap-[2.8%] px-[2.4%]" style={{ paddingTop: "2.2%", paddingBottom: "2.2%" }}>
          {shelf("Читаю сейчас", "24 книги всего", readingBooks, true)}
          {shelf("Прочитано", "1 013 томов · последние", readBooks)}
          {shelf("Куплю", "6 в списке", wishBooks)}
        </div>

        {/* Rail: цель года + скан */}
        <div
          className="flex w-[31%] flex-none flex-col gap-[3.5%] px-[2%]"
          style={{ borderLeft: `0.5px solid ${LINE}`, backgroundColor: PANEL2, paddingTop: "2.2%", paddingBottom: "2.2%" }}
        >
          <section
            className="flex flex-none flex-col overflow-hidden rounded-[3px]"
            style={{ backgroundColor: PANEL, border: `0.5px solid ${LINE}` }}
          >
            <div
              className="flex items-center justify-between px-[4.5%]"
              style={{ borderBottom: `0.5px solid ${LINE}`, paddingTop: "2.2%", paddingBottom: "2.2%" }}
            >
              <span className="text-[2.6px] font-bold">Цель года</span>
              <span className="font-mono text-[2px]" style={{ color: INK3 }}>
                2026
              </span>
            </div>
            <div className="flex items-center gap-[4px] px-[4.5%]" style={{ paddingTop: "2.4%", paddingBottom: "3%" }}>
              <span className="relative grid flex-none place-items-center" style={{ width: "17px", height: "17px" }}>
                <svg viewBox="0 0 64 64" className="h-full w-full" style={{ transform: "rotate(-90deg)" }}>
                  <circle cx="32" cy="32" r="26" fill="none" stroke="rgba(236,227,208,0.1)" strokeWidth="6" />
                  <circle
                    cx="32"
                    cy="32"
                    r="26"
                    fill="none"
                    stroke={COPPER}
                    strokeWidth="6"
                    strokeLinecap="round"
                    pathLength={100}
                    strokeDasharray={100}
                    strokeDashoffset="9.3"
                  />
                </svg>
                <span className="absolute flex flex-col items-center">
                  <b className="font-mono text-[4.4px] font-bold" style={{ color: INK }}>
                    68
                  </b>
                  <i className="font-mono text-[1.8px] not-italic" style={{ color: INK3 }}>
                    из 75
                  </i>
                </span>
              </span>
              <span className="flex min-w-0 flex-1 flex-col gap-[1.6px]">
                <span className="text-[2.1px]" style={{ color: INK2 }}>
                  <b className="font-mono font-bold" style={{ color: INK }}>8 412</b> страниц за год
                </span>
                {[
                  ["Ремарк", "100%", "23"],
                  ["Кинг", "78%", "18"],
                  ["Стругацкие", "61%", "14"],
                ].map(([n, w, v]) => (
                  <span key={n} className="flex items-center gap-[2.5px]">
                    <span className="w-[26%] flex-none truncate text-[2px]" style={{ color: INK2 }}>
                      {n}
                    </span>
                    <span className="h-[1.6px] flex-1 overflow-hidden rounded-[1px]" style={{ backgroundColor: "rgba(236,227,208,0.1)" }}>
                      <i
                        className="block h-full rounded-[1px]"
                        style={{ width: w, background: "linear-gradient(90deg,#a5653a,#d08b5b)" }}
                      />
                    </span>
                    <span className="w-[5px] flex-none text-right font-mono text-[1.9px]" style={{ color: INK3 }}>
                      {v}
                    </span>
                  </span>
                ))}
              </span>
            </div>
          </section>

          <section
            className="flex flex-none flex-col overflow-hidden rounded-[3px]"
            style={{ backgroundColor: PANEL, border: `0.5px solid ${LINE}` }}
          >
            <div
              className="flex items-center justify-between px-[4.5%]"
              style={{ borderBottom: `0.5px solid ${LINE}`, paddingTop: "2.2%", paddingBottom: "2.2%" }}
            >
              <span className="text-[2.6px] font-bold">Скан ISBN</span>
              <span className="font-mono text-[2px]" style={{ color: INK3 }}>
                ~3 сек на книгу
              </span>
            </div>
            <div className="flex flex-col gap-[2px] px-[4.5%]" style={{ paddingTop: "2.6%", paddingBottom: "3%" }}>
              <span
                className="relative flex items-center overflow-hidden rounded-[2px] px-[2.5px]"
                style={{ height: "6.5px", border: `0.5px solid ${LINE2}`, backgroundColor: PANEL2 }}
              >
                <span className="font-mono text-[2.4px]" style={{ color: INK2, letterSpacing: "0.04em" }}>
                  978-5-17-113688-8
                </span>
                {/* луч скана проезжает по зоне (фазы 14–26% петли) */}
                <i
                  className="mini-scan absolute"
                  style={{
                    left: "2px",
                    right: "2px",
                    top: "0.5px",
                    height: "0.9px",
                    borderRadius: "1px",
                    background: "linear-gradient(90deg, transparent, #d08b5b, transparent)",
                    animationDuration: "9s",
                    willChange: "transform, opacity",
                  }}
                />
              </span>
              <span
                className="grid place-items-center rounded-[2px] font-mono text-[2.4px] font-bold"
                style={{ height: "5.5px", background: "linear-gradient(135deg,#d08b5b,#a5653a)", color: "#241108" }}
              >
                Сканировать
              </span>
            </div>
          </section>
        </div>
      </div>

      {/* Тост вспыхивает после прилёта обложки на полку */}
      <div
        className="mini-pop absolute flex items-center gap-[3px]"
        style={{
          left: "2.5%",
          bottom: "3.5%",
          animationDuration: "9s",
          borderRadius: "2.5px",
          backgroundColor: "#0c1914",
          border: `0.5px solid ${LINE2}`,
          color: INK,
          padding: "1.4% 2.6%",
          boxShadow: "0 3px 8px -2px rgba(4,12,9,0.9)",
          willChange: "transform, opacity",
        }}
      >
        <i className="h-[2px] w-[2px] rounded-full" style={{ backgroundColor: COPPER }} />
        <span className="text-[2.4px] font-medium">Внесена: «Граф Монте-Кристо» · Дюма</span>
      </div>
    </div>
  );
}

/* GarageFlowScene — app-режим: статичный кадр пульта пайплайна.
   Петля: лампы этапов загораются цепочкой CRM → Pandas → Sheets →
   Telegram (keyframes mini-stage-1..4), лог-строка влетает в терминал
   (mini-log), сводка прилетает в чат Telegram (mini-msg) — без
   скролла страницы. */

function GarageFlowScene() {
  const INK = "#f0f2f4";
  const INK2 = "#b7bfc6";
  const INK3 = "#77828b";
  const LINE = "rgba(240,242,244,0.12)";
  const LINE2 = "rgba(240,242,244,0.22)";
  const PANEL = "#191d20";
  const PANEL2 = "#15181a";
  const TERM = "#0c0f10";
  const AMBER = "#f2b53d";
  const LIVE = "#4ade80";
  const RED = "#ef6a5a";

  const stages = [
    { name: "amoCRM API", meta: "выгрузка · 3 воронки", k: "1" },
    { name: "Pandas", meta: "дубли · таймзоны", k: "2" },
    { name: "Sheets", meta: "вкладка «Дашборд»", k: "3" },
    { name: "Telegram", meta: "сводка владельцу", k: "4" },
  ];

  const lamp = (k: string) => (
    <span className="relative block flex-none" style={{ width: "3.2px", height: "3.2px" }}>
      <i
        className="absolute inset-0 rounded-full"
        style={{ backgroundColor: AMBER, boxShadow: "0 0 3px rgba(242,181,61,0.55)" }}
      />
      {/* тусклая шляпка тает → открывает янтарную лампу (только opacity) */}
      <i
        className={`mini-stage-${k} absolute inset-0 rounded-full`}
        style={{ backgroundColor: "#2b3238", border: `0.5px solid ${LINE2}`, animationDuration: "9s", willChange: "opacity" }}
      />
    </span>
  );

  return (
    <div
      className="relative flex h-full w-full flex-col overflow-hidden"
      style={{ backgroundColor: "#101314", color: INK }}
    >
      {/* Топбар */}
      <div
        className="flex flex-none items-center gap-[4px] px-[2.4%]"
        style={{ borderBottom: `0.5px solid ${LINE}`, backgroundColor: PANEL2, paddingTop: "1.9%", paddingBottom: "1.9%" }}
      >
        <span
          className="grid h-[6px] w-[6px] flex-none place-items-center rounded-[1.5px] font-mono text-[2.4px] font-bold"
          style={{ background: "linear-gradient(135deg,#f2b53d,#d99a1f)", color: "#16130a" }}
        >
          GF
        </span>
        <span className="text-[3.4px] font-extrabold tracking-[0.05em]" style={{ color: INK }}>
          GARAGEFLOW
        </span>
        <span style={{ color: "rgba(240,242,244,0.22)" }}>/</span>
        <span className="text-[2.6px]" style={{ color: INK3 }}>
          «Мотор-Сервис» · 4 филиала
        </span>

        <div className="ml-auto flex flex-none items-center gap-[5px]">
          <span
            className="flex items-center gap-[2px] rounded-full px-[3px] py-[0.5%] text-[2.2px] font-semibold"
            style={{ border: "0.5px solid rgba(74,222,128,0.35)", backgroundColor: "rgba(74,222,128,0.08)", color: LIVE }}
          >
            <i className="mini-blink block h-[2.2px] w-[2.2px] rounded-full" style={{ backgroundColor: LIVE }} />
            пайплайн активен
          </span>
          <span
            className="rounded-[2.5px] px-[3.5px] py-[1%] text-[2.6px] font-bold"
            style={{
              background: "linear-gradient(135deg,#f2b53d,#d99a1f)",
              color: "#16130a",
              boxShadow: "0 1.5px 3px -1px rgba(242,181,61,0.6)",
            }}
          >
            Запустить сейчас
          </span>
        </div>
      </div>

      {/* Тело: пульт + отчёт/телеграм */}
      <div className="flex min-h-0 flex-1">
        <div className="flex min-w-0 flex-1 flex-col gap-[3%] px-[2.4%]" style={{ paddingTop: "2.2%", paddingBottom: "2.2%" }}>
          {/* Пайплайн */}
          <div className="flex flex-none items-stretch gap-[1.6%]">
            {stages.map((s, i) => (
              <div key={s.name} className="flex min-w-0 flex-1 items-center gap-[1.6%]">
                <div
                  className="flex min-w-0 flex-1 flex-col gap-[0.6px] rounded-[2.5px] px-[2.4%]"
                  style={{
                    paddingTop: "1.8%",
                    paddingBottom: "1.8%",
                    border: `0.5px solid ${LINE}`,
                    backgroundColor: PANEL,
                    boxShadow: "0 2px 6px -2px rgba(4,6,7,0.8)",
                  }}
                >
                  {lamp(s.k)}
                  <span className="text-[2.5px] font-bold" style={{ color: INK }}>
                    {s.name}
                  </span>
                  <span className="truncate font-mono text-[1.9px]" style={{ color: INK3 }}>
                    {s.meta}
                  </span>
                </div>
                {i < stages.length - 1 ? (
                  <span className="flex-none text-[2.6px]" style={{ color: INK3 }}>
                    →
                  </span>
                ) : null}
              </div>
            ))}
          </div>

          {/* Лог */}
          <section
            className="relative flex min-h-0 flex-1 flex-col overflow-hidden rounded-[3px]"
            style={{ border: `0.5px solid ${LINE}`, backgroundColor: TERM }}
          >
            <div
              className="flex flex-none items-center justify-between px-[4.5%]"
              style={{ borderBottom: `0.5px solid ${LINE}`, paddingTop: "2%", paddingBottom: "2%" }}
            >
              <span className="text-[2.5px] font-bold">Лог прогона</span>
              <span className="font-mono text-[2px]" style={{ color: INK3 }}>
                #1235 · сегодня
              </span>
            </div>
            <div className="flex min-h-0 flex-1 flex-col gap-[1.4px] px-[4.5%] font-mono text-[2.2px]" style={{ paddingTop: "2.2%" }}>
              <p style={{ color: INK2 }}>
                <span style={{ color: "#5a636b" }}>[09:00:04]</span> amocrm: выгружено{" "}
                <b style={{ color: INK }}>1 284 сделки</b> (4 филиала)
              </p>
              <p style={{ color: INK2 }}>
                <span style={{ color: "#5a636b" }}>[09:00:07]</span> pandas: удалено <b style={{ color: INK }}>38 дублей</b> ·
                услуги 142 → 37 SKU
              </p>
              <p style={{ color: INK2 }}>
                <span style={{ color: "#5a636b" }}>[09:00:09]</span> sheets: «Дашборд» ·{" "}
                <b style={{ color: INK }}>1 246 строк</b> обновлено
              </p>
              {/* итоговая строка влетает в фазе петли */}
              <p className="mini-log" style={{ color: LIVE, animationDuration: "9s", willChange: "transform, opacity" }}>
                <span style={{ color: "#5a636b" }}>[09:00:10]</span> ✓ сводка доставлена в <b>4 чата</b>
              </p>
              <span className="mt-auto flex-none" style={{ paddingBottom: "2%" }}>
                <i
                  className="mini-blink block h-[3px] w-[1.4px]"
                  style={{ backgroundColor: AMBER, animationDuration: "1.1s" }}
                />
              </span>
            </div>
          </section>
        </div>

        {/* Отчёт + Telegram */}
        <div
          className="flex w-[32%] flex-none flex-col gap-[3.5%] px-[2%]"
          style={{ borderLeft: `0.5px solid ${LINE}`, backgroundColor: PANEL2, paddingTop: "2.2%", paddingBottom: "2.2%" }}
        >
          <section
            className="flex flex-none flex-col overflow-hidden rounded-[3px]"
            style={{ backgroundColor: PANEL, border: `0.5px solid ${LINE}` }}
          >
            <div
              className="flex items-center justify-between px-[4.5%]"
              style={{ borderBottom: `0.5px solid ${LINE}`, paddingTop: "2.2%", paddingBottom: "2.2%" }}
            >
              <span className="text-[2.5px] font-bold">Сводка за вчера</span>
              <span className="font-mono text-[2px]" style={{ color: INK3 }}>
                среда · 09:10
              </span>
            </div>
            <div className="flex flex-col" style={{ paddingBottom: "1%" }}>
              {[
                ["Ленина", "412 800 ₽", "47", "86%", false],
                ["Гагарина", "356 400 ₽", "41", "79%", false],
                ["Комсомольская", "264 900 ₽", "33", "54%", true],
              ].map(([n, v, o, load, bad]) => (
                <div
                  key={n as string}
                  className="flex items-center gap-[3px] px-[4.5%]"
                  style={{ paddingTop: "1.7%", paddingBottom: "1.7%", borderBottom: `0.5px solid ${LINE}` }}
                >
                  <span className="min-w-0 flex-1 truncate text-[2.2px] font-semibold" style={{ color: INK }}>
                    {n}
                  </span>
                  <span className="flex-none font-mono text-[2.2px]" style={{ color: INK }}>
                    {v}
                  </span>
                  <span className="w-[5px] flex-none text-right font-mono text-[2px]" style={{ color: INK3 }}>
                    {o}
                  </span>
                  <span
                    className="w-[8px] flex-none text-right font-mono text-[2px] font-bold"
                    style={{ color: bad ? RED : LIVE }}
                  >
                    {load}
                  </span>
                </div>
              ))}
              <div className="flex items-center gap-[3px] px-[4.5%]" style={{ paddingTop: "2%", paddingBottom: "2.4%" }}>
                <span className="flex-1 text-[2.3px] font-bold" style={{ color: INK }}>
                  итого
                </span>
                <span className="flex-none font-mono text-[2.4px] font-bold" style={{ color: INK }}>
                  1 332 300 ₽
                </span>
                <span className="flex-none font-mono text-[2px] font-bold" style={{ color: LIVE }}>
                  +9,4%
                </span>
              </div>
            </div>
          </section>

          <section
            className="relative flex min-h-0 flex-1 flex-col overflow-hidden rounded-[3px]"
            style={{ backgroundColor: PANEL, border: `0.5px solid ${LINE}` }}
          >
            <div
              className="flex items-center justify-between px-[4.5%]"
              style={{ borderBottom: `0.5px solid ${LINE}`, paddingTop: "2.2%", paddingBottom: "2.2%" }}
            >
              <span className="text-[2.5px] font-bold">Telegram · владелец</span>
              <span className="font-mono text-[2px]" style={{ color: INK3 }}>
                GarageFlow Bot
              </span>
            </div>
            <div className="flex min-h-0 flex-1 flex-col gap-[2px] px-[4.5%]" style={{ paddingTop: "2.4%", paddingBottom: "3%" }}>
              <div className="flex-none rounded-[2px] rounded-tl-[0.5px] px-[2.6%] py-[1.8%]" style={{ backgroundColor: "#1d2326", border: `0.5px solid ${LINE}` }}>
                <p className="font-mono text-[1.8px]" style={{ color: INK3 }}>
                  вчера, 09:10
                </p>
                <p className="text-[2.1px] leading-[1.5]" style={{ color: INK2 }}>
                  📊 Мотор-Сервис — вторник: 1 217 900 ₽ · 148 заказов
                </p>
              </div>
              {/* свежая сводка влетает в фазе петли */}
              <div
                className="mini-msg flex-none rounded-[2px] rounded-tl-[0.5px] px-[2.6%] py-[1.8%]"
                style={{
                  backgroundColor: "#1d2326",
                  border: `0.5px solid rgba(242,181,61,0.4)`,
                  animationDuration: "9s",
                  willChange: "transform, opacity",
                }}
              >
                <p className="font-mono text-[1.8px]" style={{ color: INK3 }}>
                  сегодня, 09:10
                </p>
                <p className="text-[2.1px] leading-[1.5]" style={{ color: INK2 }}>
                  📊 <b style={{ color: INK }}>Мотор-Сервис — вчера:</b> 1 332 300 ₽ ·{" "}
                  <b style={{ color: LIVE }}>+9,4%</b> · 159 заказов · загрузка 78%
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

/* PipeConnectScene — app-режим: статичный кадр шлюза CRM ↔ мессенджеры.
   Петля-сценарий: клиент пишет в WhatsApp (mini-bubble), сообщение
   само становится сделкой в воронке (mini-deal, бейдж «автолид»),
   ответ менеджера из CRM улетает в тот же чат (mini-reply) — без
   скролла страницы. */

function PipeConnectScene() {
  const INK = "#f2f1f7";
  const INK2 = "#b8b4cc";
  const INK3 = "#7d7899";
  const LINE = "rgba(242,241,247,0.12)";
  const PANEL = "#1c1937";
  const PANEL2 = "#171430";
  const CHAT_BG = "#120f24";
  const BUBBLE_IN = "#241f42";
  const BUBBLE_OUT = "#2c2454";
  const LAV = "#a78bfa";
  const PINK = "#f472b6";
  const LIVE = "#4ade80";

  const bubble = (text: string, out = false, extraClass = "") => (
    <div
      className={`relative self-${out ? "end" : "start"} max-w-[88%] ${extraClass}`}
      style={{
        padding: "2% 3%",
        borderRadius: "2.5px",
        borderTopLeftRadius: out ? undefined : "0.5px",
        borderTopRightRadius: out ? "0.5px" : undefined,
        alignSelf: out ? "flex-end" : "flex-start",
        backgroundColor: out ? BUBBLE_OUT : BUBBLE_IN,
        border: out ? `0.5px solid rgba(167,139,250,0.3)` : `0.5px solid ${LINE}`,
      }}
    >
      <span className="block text-[2.2px] leading-[1.45]" style={{ color: INK }}>
        {text}
      </span>
      <i
        className="absolute right-[4%] font-mono not-italic text-[1.7px]"
        style={{ bottom: "2%", color: out ? PINK : INK3 }}
      >
        {out ? "✓✓" : ""}
      </i>
    </div>
  );

  const dealCard = (name: string, sum: string, auto = false, extraClass = "") => (
    <article
      className={`relative ${extraClass}`}
      style={{
        padding: "2% 3%",
        borderRadius: "2px",
        border: `0.5px solid ${LINE}`,
        backgroundColor: PANEL2,
      }}
    >
      {auto ? (
        <span
          className="absolute font-mono font-bold uppercase"
          style={{
            top: "4%",
            right: "4%",
            padding: "0.3px 1.5px",
            borderRadius: "1px",
            fontSize: "1.5px",
            letterSpacing: "0.08em",
            backgroundColor: "rgba(167,139,250,0.14)",
            border: "0.4px solid rgba(167,139,250,0.5)",
            color: LAV,
          }}
        >
          автолид
        </span>
      ) : null}
      <p className="text-[2.2px] font-semibold" style={{ color: INK }}>
        {name} <span className="font-mono text-[1.8px]" style={{ color: INK3 }}>· WhatsApp</span>
      </p>
      <p className="font-mono text-[1.9px]" style={{ color: INK2, marginTop: "0.8px" }}>
        {sum}
      </p>
    </article>
  );

  return (
    <div
      className="relative flex h-full w-full flex-col overflow-hidden"
      style={{ backgroundColor: "#14122b", color: INK }}
    >
      {/* Топбар */}
      <div
        className="flex flex-none items-center gap-[4px] px-[2.4%]"
        style={{ borderBottom: `0.5px solid ${LINE}`, backgroundColor: PANEL2, paddingTop: "1.9%", paddingBottom: "1.9%" }}
      >
        <span
          className="grid h-[6px] w-[6px] flex-none place-items-center rounded-[1.5px] font-mono text-[2.4px] font-bold"
          style={{ background: "linear-gradient(135deg,#a78bfa,#8b6cf0)", color: "#17122e" }}
        >
          PC
        </span>
        <span className="text-[3.4px] font-extrabold tracking-[0.05em]" style={{ color: INK }}>
          PIPECONNECT
        </span>
        <span style={{ color: "rgba(242,241,247,0.22)" }}>/</span>
        <span className="text-[2.6px]" style={{ color: INK3 }}>
          «Тандем-Опт» · отдел продаж
        </span>

        <div className="ml-auto flex flex-none items-center gap-[5px]">
          <span
            className="flex items-center gap-[2px] rounded-full px-[3px] py-[0.5%] text-[2.2px] font-semibold"
            style={{ border: "0.5px solid rgba(74,222,128,0.35)", backgroundColor: "rgba(74,222,128,0.08)", color: LIVE }}
          >
            <i className="mini-blink block h-[2.2px] w-[2.2px] rounded-full" style={{ backgroundColor: LIVE }} />
            вебхуки: 2
          </span>
          <span className="font-mono text-[2.2px]" style={{ color: INK3 }}>
            лидов: <b className="font-bold" style={{ color: LAV }}>12</b>
          </span>
        </div>
      </div>

      {/* Тело: чат + CRM */}
      <div className="flex min-h-0 flex-1">
        {/* WhatsApp-чат */}
        <div
          className="flex min-h-0 w-[36%] flex-none flex-col"
          style={{ borderRight: `0.5px solid ${LINE}`, backgroundColor: CHAT_BG }}
        >
          <div
            className="flex flex-none items-center gap-[3px] px-[3%]"
            style={{ borderBottom: `0.5px solid ${LINE}`, paddingTop: "1.9%", paddingBottom: "1.9%" }}
          >
            <span
              className="grid h-[6px] w-[6px] flex-none place-items-center rounded-full text-[2px] font-bold"
              style={{ background: "linear-gradient(135deg,#f472b6,#a78bfa)", color: "#17122e" }}
            >
              АЛ
            </span>
            <span className="text-[2.4px] font-bold">Алина</span>
            <span className="font-mono text-[1.8px]" style={{ color: INK3 }}>
              · онлайн
            </span>
          </div>
          <div className="relative flex min-h-0 flex-1 flex-col gap-[3px] px-[4%]" style={{ paddingTop: "3%", paddingBottom: "3%" }}>
            {bubble("Добрый день! Вы работаете с юрлицами?")}
            {bubble("Здравствуйте! Да — счёт и закрывающие без проблем.", true)}
            {/* клиент пишет (фазы 3–9%) */}
            <div className="mini-bubble flex-none" style={{ willChange: "transform, opacity", animationDuration: "9s" }}>
              {bubble("Нужны 3 ноутбука для офиса · скидка на объём?")}
            </div>
            {/* ответ менеджера из CRM улетает в чат (фазы 25–31%) */}
            <div className="mini-reply flex-none" style={{ willChange: "transform, opacity", animationDuration: "9s" }}>
              {bubble("Да — 8% от трёх штук. Подобрать модели?", true)}
            </div>
          </div>
        </div>

        {/* CRM: воронка */}
        <div className="flex min-w-0 flex-1 flex-col px-[2.4%]" style={{ paddingTop: "2.2%", paddingBottom: "2.2%" }}>
          <div className="flex flex-none items-baseline justify-between" style={{ marginBottom: "2%" }}>
            <span className="text-[2.9px] font-bold">amoCRM · воронка «Оптовые продажи»</span>
            <span className="font-mono text-[2px]" style={{ color: INK3 }}>
              синхронизировано 09:41
            </span>
          </div>
          <div className="grid min-h-0 flex-1 grid-cols-3 gap-[2%]">
            <section
              className="flex flex-col overflow-hidden rounded-[3px]"
              style={{ backgroundColor: PANEL, border: `0.5px solid ${LINE}` }}
            >
              <div
                className="flex flex-none items-center justify-between px-[4%]"
                style={{ borderBottom: `0.5px solid ${LINE}`, paddingTop: "2%", paddingBottom: "2%" }}
              >
                <span className="text-[2.3px] font-bold">Новые</span>
                <span className="font-mono text-[1.9px]" style={{ color: INK3 }}>
                  3
                </span>
              </div>
              <div className="flex min-h-0 flex-1 flex-col gap-[2px] px-[4%]" style={{ paddingTop: "2.2%", paddingBottom: "3%" }}>
                {/* сделка создаётся сама из сообщения (фазы 13–19%) */}
                <div className="mini-deal flex-none" style={{ willChange: "transform, opacity", animationDuration: "9s" }}>
                  {dealCard("Алина", "214 500 ₽ · ноутбуки × 3", true)}
                </div>
                {dealCard("Пётр", "84 000 ₽ · запчасти Hyundai")}
                {dealCard("Дарья", "41 500 ₽ · кофе-машина × 2")}
              </div>
            </section>

            <section
              className="flex flex-col overflow-hidden rounded-[3px]"
              style={{ backgroundColor: PANEL, border: `0.5px solid ${LINE}` }}
            >
              <div
                className="flex flex-none items-center justify-between px-[4%]"
                style={{ borderBottom: `0.5px solid ${LINE}`, paddingTop: "2%", paddingBottom: "2%" }}
              >
                <span className="text-[2.3px] font-bold">В работе</span>
                <span className="font-mono text-[1.9px]" style={{ color: INK3 }}>
                  1
                </span>
              </div>
              <div className="flex min-h-0 flex-1 flex-col gap-[2px] px-[4%]" style={{ paddingTop: "2.2%", paddingBottom: "3%" }}>
                {dealCard("Сергей", "128 900 ₽ · стеллажи складские")}
              </div>
            </section>

            <section
              className="flex flex-col overflow-hidden rounded-[3px]"
              style={{ backgroundColor: PANEL, border: `0.5px solid ${LINE}` }}
            >
              <div
                className="flex flex-none items-center justify-between px-[4%]"
                style={{ borderBottom: `0.5px solid ${LINE}`, paddingTop: "2%", paddingBottom: "2%" }}
              >
                <span className="text-[2.3px] font-bold">Счёт отправлен</span>
                <span className="font-mono text-[1.9px]" style={{ color: INK3 }}>
                  1
                </span>
              </div>
              <div className="flex min-h-0 flex-1 flex-col gap-[2px] px-[4%]" style={{ paddingTop: "2.2%", paddingBottom: "3%" }}>
                {dealCard("Игорь", "56 300 ₽ · ИБП и батареи")}
              </div>
            </section>
          </div>

          {/* журнал синхронизации */}
          <div className="flex flex-none items-center gap-[4px]" style={{ marginTop: "2.4%" }}>
            {["message.received", "deal.created · 1,2 с", "reply.sent"].map((e, i) => (
              <span
                key={e}
                className="flex items-center gap-[2px] rounded-[2px] px-[2.4%] py-[0.8%] font-mono text-[1.9px]"
                style={{
                  border: i === 0 ? "0.5px solid rgba(74,222,128,0.3)" : `0.5px solid ${LINE}`,
                  backgroundColor: PANEL,
                  color: INK2,
                }}
              >
                <i className="not-italic font-bold" style={{ color: LIVE }}>
                  ✓
                </i>
                {e}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* DataHarvestScene — app-режим: статичный кадр радара мониторинга.
   Петля: краулер обходит источники — ячейки радара вспыхивают
   цепочкой (mini-src-1..3), затем в таблице цен вспыхивает дельта
   (mini-price — лаймовая подложка под ячейкой) — без скролла. */

function DataHarvestScene() {
  const INK = "#eef2ee";
  const INK2 = "#a8b3a8";
  const INK3 = "#6b776b";
  const LINE = "rgba(238,242,238,0.12)";
  const PANEL = "#161b18";
  const PANEL2 = "#121715";
  const LIME = "#c8f542";

  const srcCells = [
    { abbr: "ТП", name: "ТехноПарк", url: "technopark.ru", k: "1" },
    { abbr: "ГЗ", name: "Гизмо", url: "gizmo.ru", k: "2" },
    { abbr: "ЦТ", name: "ЦенаТочка", url: "cenatocka.ru", k: "3" },
  ];

  const rows = [
    { name: "Ноутбук 15,6″ «Лен-5»", ours: "52 990 ₽", comp: "ТехноПарк", price: "51 290 ₽", pos: "#2", flash: true },
    { name: "Смартфон X12 128 ГБ", ours: "24 490 ₽", comp: "Гизмо", price: "24 990 ₽", pos: "#3", flash: false },
    { name: "Наушники ANC Pro", ours: "7 990 ₽", comp: "ЦенаТочка", price: "7 690 ₽", pos: "#4", flash: false },
    { name: "Монитор 27″ 165 Гц", ours: "18 990 ₽", comp: "Электрум", price: "18 490 ₽", pos: "#2", flash: false },
  ];

  const srcCell = (s: { abbr: string; name: string; url: string; k: string }) => (
    <div
      key={s.k}
      className="relative flex flex-none flex-col gap-[0.6px] overflow-hidden rounded-[2.5px] px-[4%]"
      style={{
        paddingTop: "2.4%",
        paddingBottom: "2.4%",
        border: `0.5px solid ${LINE}`,
        backgroundColor: PANEL,
        boxShadow: "0 2px 6px -2px rgba(3,5,4,0.85)",
      }}
    >
      <span
        className="grid h-[5.5px] w-[5.5px] flex-none place-items-center rounded-[1.5px] font-mono text-[2.2px] font-bold"
        style={{ backgroundColor: "rgba(200,245,66,0.12)", border: "0.5px solid rgba(200,245,66,0.5)", color: LIME }}
      >
        {s.abbr}
      </span>
      <span className="text-[2.3px] font-bold" style={{ color: INK }}>
        {s.name}
      </span>
      <span className="font-mono text-[1.8px]" style={{ color: INK3 }}>
        {s.url}
      </span>
      <span className="font-mono text-[1.8px]" style={{ color: INK2 }}>
        ✓ собирается
      </span>
      {/* лампа-шляпка: тает, открывая «живой» обход (только opacity) */}
      <i
        className={`mini-src-${s.k} absolute inset-0`}
        style={{ backgroundColor: PANEL, animationDuration: "9s", willChange: "opacity" }}
      />
    </div>
  );

  return (
    <div
      className="relative flex h-full w-full flex-col overflow-hidden"
      style={{ backgroundColor: "#0e1112", color: INK }}
    >
      {/* Топбар */}
      <div
        className="flex flex-none items-center gap-[4px] px-[2.4%]"
        style={{ borderBottom: `0.5px solid ${LINE}`, backgroundColor: PANEL2, paddingTop: "1.9%", paddingBottom: "1.9%" }}
      >
        <span
          className="grid h-[6px] w-[6px] flex-none place-items-center rounded-[1.5px] font-mono text-[2.4px] font-bold"
          style={{ background: "linear-gradient(135deg,#c8f542,#a5d62e)", color: "#101408" }}
        >
          DH
        </span>
        <span className="text-[3.4px] font-extrabold tracking-[0.05em]" style={{ color: INK }}>
          DATAHARVEST
        </span>
        <span style={{ color: "rgba(238,242,238,0.22)" }}>/</span>
        <span className="text-[2.6px]" style={{ color: INK3 }}>
          «Прайс-Радар» · 6 источников
        </span>

        <div className="ml-auto flex flex-none items-center gap-[5px]">
          <span
            className="flex items-center gap-[2px] rounded-full px-[3px] py-[0.5%] text-[2.2px] font-semibold"
            style={{ border: "0.5px solid rgba(200,245,66,0.35)", backgroundColor: "rgba(200,245,66,0.12)", color: LIME }}
          >
            <i className="mini-blink block h-[2.2px] w-[2.2px] rounded-full" style={{ backgroundColor: LIME }} />
            краулер · 24/7
          </span>
          <span
            className="rounded-[2.5px] px-[3.5px] py-[1%] text-[2.6px] font-bold"
            style={{
              background: "linear-gradient(135deg,#c8f542,#a5d62e)",
              color: "#101408",
              boxShadow: "0 1.5px 3px -1px rgba(200,245,66,0.5)",
            }}
          >
            Собрать сейчас
          </span>
        </div>
      </div>

      {/* Тело: радар + таблица */}
      <div className="flex min-h-0 flex-1">
        <div
          className="flex min-h-0 w-[30%] flex-none flex-col gap-[2.5%] px-[2.2%]"
          style={{ borderRight: `0.5px solid ${LINE}`, backgroundColor: PANEL2, paddingTop: "2.2%", paddingBottom: "2.2%" }}
        >
          <div className="flex flex-none items-baseline justify-between px-[0.5%]">
            <span className="text-[2.6px] font-bold">Источники</span>
            <span className="font-mono text-[1.9px]" style={{ color: INK3 }}>
              цикл #47
            </span>
          </div>
          {srcCells.map((s) => srcCell(s))}
          <p
            className="mt-auto flex-none rounded-[2px] px-[2.4%] py-[1.8%] font-mono text-[1.9px]"
            style={{ border: `0.5px dashed rgba(238,242,238,0.22)`, color: INK2 }}
          >
            прокси-пул 12 · 0 блокировок
          </p>
        </div>

        {/* Таблица цен */}
        <div className="flex min-w-0 flex-1 flex-col px-[2.4%]" style={{ paddingTop: "2.2%", paddingBottom: "2.2%" }}>
          <div className="flex flex-none items-baseline justify-between" style={{ marginBottom: "2%" }}>
            <span className="text-[2.9px] font-bold">Мониторинг цен</span>
            <span className="font-mono text-[2px]" style={{ color: INK3 }}>
              обновлено 14:32
            </span>
          </div>

          <section
            className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-[3px]"
            style={{ backgroundColor: PANEL, border: `0.5px solid ${LINE}` }}
          >
            <div
              className="flex flex-none items-center gap-[3px] px-[4%] font-mono text-[1.8px] uppercase"
              style={{ borderBottom: `0.5px solid ${LINE}`, paddingTop: "2%", paddingBottom: "2%", letterSpacing: "0.12em", color: INK3 }}
            >
              <span className="flex-1">товар</span>
              <span className="w-[16%] flex-none text-right">наша</span>
              <span className="w-[20%] flex-none">мин. конкурент</span>
              <span className="w-[16%] flex-none text-right">цена</span>
              <span className="w-[8%] flex-none text-right">поз.</span>
            </div>
            {rows.map((r) => (
              <div
                key={r.name}
                className="flex flex-none items-center gap-[3px] px-[4%]"
                style={{ borderBottom: `0.5px solid ${LINE}`, paddingTop: "2.1%", paddingBottom: "2.1%" }}
              >
                <span className="min-w-0 flex-1 truncate text-[2.2px] font-semibold" style={{ color: INK }}>
                  {r.name}
                </span>
                <span className="w-[16%] flex-none text-right font-mono text-[2.1px]" style={{ color: INK2 }}>
                  {r.ours}
                </span>
                <span className="w-[20%] flex-none truncate text-[2.1px]" style={{ color: INK2 }}>
                  {r.comp}
                </span>
                <span className="relative w-[16%] flex-none text-right font-mono text-[2.1px]" style={{ color: INK }}>
                  {r.price}
                  {r.flash ? (
                    /* дельта вспыхивает после обхода (фазы 30–40%) */
                    <i
                      className="mini-price absolute inset-0"
                      style={{
                        backgroundColor: "rgba(200,245,66,0.22)",
                        boxShadow: "inset 0 0 0 0.5px rgba(200,245,66,0.5)",
                        animationDuration: "9s",
                        willChange: "opacity",
                      }}
                    />
                  ) : null}
                </span>
                <span className="w-[8%] flex-none text-right font-mono text-[2.1px] font-bold" style={{ color: LIME }}>
                  {r.pos}
                </span>
              </div>
            ))}
          </section>

          {/* сводка */}
          <div className="grid flex-none grid-cols-3 gap-[2%]" style={{ marginTop: "2.4%" }}>
            {[
              ["1 412", "цен за сутки"],
              ["6", "источников"],
              ["0", "блокировок"],
            ].map(([v, l]) => (
              <div
                key={l}
                className="flex flex-col rounded-[2.5px] px-[3.4%]"
                style={{
                  paddingTop: "1.9%",
                  paddingBottom: "2.2%",
                  border: `0.5px solid ${LINE}`,
                  backgroundColor: PANEL,
                }}
              >
                <b className="font-mono text-[3px] font-bold" style={{ color: LIME }}>
                  {v}
                </b>
                <span className="text-[1.9px]" style={{ color: INK3 }}>
                  {l}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* BeautyDeskScene — app-режим: статичный кадр бота-записи.
   Петля: на инлайн-кнопке услуги вспыхивает «нажатие» (mini-tap),
   ответ клиента появляется в чате и карточка «Запись № 218»
   (mini-msg2), затем событие приземляется в календаре мастера
   (mini-event) — без скролла. */

function BeautyDeskScene() {
  const BG = "#faf4f1";
  const PANEL = "#ffffff";
  const SCREEN = "#fdf7f4";
  const BEZEL = "#2b2225";
  const INK = "#43302f";
  const INK2 = "#8a6f6d";
  const INK3 = "#bda49f";
  const LINE = "rgba(67,48,47,0.10)";
  const LINE2 = "rgba(67,48,47,0.20)";
  const ROSE = "#d4737f";
  const ROSE_D = "#b9545f";
  const ROSE_SOFT = "rgba(212,115,127,0.12)";
  const BUSY = "#f3e6e1";

  const services = [
    { label: "Стрижка + укладка", sub: "1 800 ₽ · 1,5 ч" },
    { label: "Окрашивание", sub: "4 500 ₽ · 2,5 ч" },
    { label: "Маникюр", sub: "2 200 ₽ · 1 ч" },
    { label: "Уход SPA", sub: "2 800 ₽ · 1,5 ч" },
  ];

  const lanes = ["Анна", "Мария", "Ольга"];

  /* [мастер, слот, подпись] — предзаполненное расписание */
  const busyCells: Array<[number, number, string]> = [
    [0, 0, "Окрашивание"],
    [1, 2, "Стрижка"],
    [2, 3, "Маникюр"],
  ];

  const slotRows = ["10:00", "11:30", "13:00", "14:30"];

  return (
    <div
      className="relative flex h-full w-full flex-col overflow-hidden"
      style={{ backgroundColor: BG, color: INK }}
    >
      {/* Топбар */}
      <div
        className="flex flex-none items-center gap-[4px] px-[2.4%]"
        style={{ borderBottom: `0.5px solid ${LINE}`, backgroundColor: "rgba(255,255,255,0.8)", paddingTop: "1.9%", paddingBottom: "1.9%" }}
      >
        <span
          className="grid h-[6px] w-[6px] flex-none place-items-center rounded-[1.5px] font-mono text-[2.4px] font-bold"
          style={{ background: "linear-gradient(135deg,#e08a94,#d4737f 55%,#c05f6d)", color: "#fff" }}
        >
          BD
        </span>
        <span className="text-[3.4px] font-extrabold tracking-[0.05em]">BEAUTYDESK</span>
        <span style={{ color: LINE2 }}>/</span>
        <span className="text-[2.6px]" style={{ color: INK2 }}>
          студия «Локон» · 3 мастера
        </span>

        <div className="ml-auto flex flex-none items-center gap-[5px]">
          <span
            className="flex items-center gap-[2px] rounded-full px-[3px] text-[2.2px] font-semibold"
            style={{ border: "0.5px solid rgba(212,115,127,0.4)", backgroundColor: ROSE_SOFT, color: ROSE_D, paddingTop: "0.6%", paddingBottom: "0.6%" }}
          >
            <i className="mini-blink block h-[2.2px] w-[2.2px] rounded-full" style={{ backgroundColor: ROSE }} />
            бот онлайн · 24/7
          </span>
          <span
            className="rounded-[2.5px] px-[3.5px] text-[2.6px] font-bold"
            style={{
              background: "linear-gradient(135deg,#e08a94,#d4737f 55%,#c05f6d)",
              color: "#fff",
              paddingTop: "1%",
              paddingBottom: "1%",
              boxShadow: "0 1.5px 3px -1px rgba(212,115,127,0.6)",
            }}
          >
            Авто-демо
          </span>
        </div>
      </div>

      {/* Тело: телефон + календарь */}
      <div className="flex min-h-0 flex-1">
        {/* Телефон */}
        <div className="flex min-h-0 w-[43%] flex-none items-center justify-center" style={{ padding: "2%" }}>
          <div
            className="flex h-full w-full flex-col overflow-hidden rounded-[9px]"
            style={{ backgroundColor: BEZEL, padding: "2.2%", boxShadow: "0 6px 14px -6px rgba(67,48,47,0.5)" }}
          >
            <div className="flex h-full min-h-0 w-full flex-col overflow-hidden rounded-[6px]" style={{ backgroundColor: SCREEN }}>
              {/* статус-бар + шапка чата */}
              <div className="flex flex-none items-center justify-between px-[6%] font-mono text-[1.7px]" style={{ paddingTop: "2.4%", color: INK2 }}>
                <span>9:41</span>
                <span>Telegram · LTE</span>
              </div>
              <div
                className="flex flex-none items-center gap-[3px] px-[4%]"
                style={{ borderBottom: `0.5px solid ${LINE}`, backgroundColor: "rgba(255,255,255,0.9)", paddingTop: "2.2%", paddingBottom: "2.2%" }}
              >
                <span
                  className="grid h-[7px] w-[7px] flex-none place-items-center rounded-full text-[2.2px] font-extrabold"
                  style={{ background: "linear-gradient(135deg,#e08a94,#d4737f 55%,#c05f6d)", color: "#fff" }}
                >
                  BD
                </span>
                <div className="flex min-w-0 flex-col">
                  <b className="text-[2.6px]">BeautyDesk</b>
                  <span className="flex items-center gap-[1.5px] font-mono text-[1.8px]" style={{ color: ROSE_D }}>
                    <i className="mini-blink block h-[1.6px] w-[1.6px] rounded-full" style={{ backgroundColor: ROSE }} />
                    бот
                  </span>
                </div>
              </div>

              {/* чат */}
              <div className="flex min-h-0 flex-1 flex-col gap-[2.4%] px-[4%]" style={{ paddingTop: "2.6%", paddingBottom: "2.6%" }}>
                <span
                  className="flex-none self-center rounded-full px-[4%] font-mono text-[1.6px] uppercase"
                  style={{ border: `0.5px solid ${LINE}`, backgroundColor: "rgba(255,255,255,0.85)", letterSpacing: "0.08em", color: INK2, paddingTop: "0.8%", paddingBottom: "0.8%" }}
                >
                  сегодня
                </span>

                {/* бот: приветствие */}
                <div
                  className="flex-none self-start rounded-[4px] px-[3%] rounded-bl-[1.5px]"
                  style={{ backgroundColor: PANEL, border: `0.5px solid ${LINE}`, paddingTop: "2%", paddingBottom: "2%", boxShadow: "0 1.5px 4px -2px rgba(67,48,47,0.3)" }}
                >
                  <p className="text-[2.1px] leading-[1.45]">
                    Здравствуйте! Это бот студии <b>«Локон»</b> —<br />
                    запишу к мастеру за минуту, выберите услугу:
                  </p>
                </div>

                {/* инлайн-кнопки: услуга → тап на «Окрашивании» */}
                <div className="grid flex-none grid-cols-2 gap-[2%]">
                  {services.map((s, i) => (
                    <span
                      key={s.label}
                      className={`relative grid place-items-center rounded-[3px] px-[2%] text-center ${i === 1 ? "mini-tap" : ""}`}
                      style={{
                        backgroundColor: PANEL,
                        border: "0.5px solid rgba(212,115,127,0.5)",
                        paddingTop: "2.2%",
                        paddingBottom: "2.2%",
                        boxShadow: "0 1px 3px -1px rgba(212,115,127,0.5)",
                      }}
                    >
                      <b className="text-[1.95px] font-bold" style={{ color: ROSE_D }}>
                        {s.label}
                      </b>
                      <span className="font-mono text-[1.5px]" style={{ color: INK2 }}>
                        {s.sub}
                      </span>
                      {i === 1 ? (
                        /* кольцо нажатия (фазы 0–16%) */
                        <i
                          className="absolute inset-0 rounded-[3px]"
                          style={{
                            border: "0.8px solid rgba(212,115,127,0.9)",
                            backgroundColor: ROSE_SOFT,
                            animationDuration: "9s",
                            willChange: "opacity",
                          }}
                        />
                      ) : null}
                    </span>
                  ))}
                </div>

                {/* ответ клиента + карточка записи (появляются, mini-msg2) */}
                <div
                  className="mini-msg2 flex-none self-end rounded-[4px] rounded-br-[1.5px] px-[3%]"
                  style={{
                    background: "linear-gradient(135deg,#e08a94,#d4737f 55%,#c05f6d)",
                    color: "#fff",
                    paddingTop: "2%",
                    paddingBottom: "2%",
                    animationDuration: "9s",
                    willChange: "transform, opacity",
                  }}
                >
                  <b className="text-[2.1px]">Окрашивание</b>
                </div>

                <div
                  className="mini-msg2 flex-none w-[92%] self-start overflow-hidden rounded-[4px]"
                  style={{
                    backgroundColor: PANEL,
                    border: "0.5px solid rgba(212,115,127,0.45)",
                    boxShadow: "0 2px 5px -2px rgba(212,115,127,0.55)",
                    animationDuration: "9s",
                    willChange: "transform, opacity",
                  }}
                >
                  <div
                    className="flex items-center gap-[2px] px-[3%] text-[2.2px] font-extrabold"
                    style={{ backgroundColor: ROSE_SOFT, borderBottom: "0.5px solid rgba(212,115,127,0.3)", color: ROSE_D, paddingTop: "2%", paddingBottom: "2%" }}
                  >
                    ✓ Запись № 218
                  </div>
                  <div className="flex flex-col gap-[0.8%] px-[3%]" style={{ paddingTop: "2%", paddingBottom: "2%" }}>
                    {[
                      ["услуга", "Окрашивание · 4 500 ₽"],
                      ["мастер", "Анна · топ-стилист"],
                      ["когда", "сегодня, 11 ноября · 13:00"],
                    ].map(([k, v]) => (
                      <div key={k} className="flex items-center justify-between gap-[6px] text-[1.9px]">
                        <span style={{ color: INK2 }}>{k}</span>
                        <b className="text-right">{v}</b>
                      </div>
                    ))}
                  </div>
                  <div
                    className="px-[3%] font-mono text-[1.6px]"
                    style={{ borderTop: `0.5px solid ${LINE}`, backgroundColor: SCREEN, color: ROSE_D, paddingTop: "1.6%", paddingBottom: "1.6%" }}
                  >
                    ✓ событие создано в Google Calendar
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Календарь мастеров */}
        <div className="flex min-w-0 flex-1 flex-col px-[2.2%]" style={{ paddingTop: "2.2%", paddingBottom: "2.2%" }}>
          <div className="flex flex-none items-baseline justify-between">
            <span className="text-[2.9px] font-bold">Расписание мастеров</span>
            <span className="font-mono text-[1.9px]" style={{ color: INK2 }}>
              свободных окон: 8
            </span>
          </div>
          <span className="flex-none font-mono text-[1.8px]" style={{ color: INK3 }}>
            Google Calendar · синхронизация ✓
          </span>

          {/* табы дней */}
          <div className="flex flex-none items-center gap-[2%]" style={{ paddingTop: "2.2%", paddingBottom: "2.2%" }}>
            {["Сегодня · 11.11", "Завтра · 12.11", "Пт · 13.11"].map((t, i) => (
              <span
                key={t}
                className="rounded-full px-[3.4%] text-[1.9px] font-semibold"
                style={
                  i === 0
                    ? {
                        background: "linear-gradient(135deg,#e08a94,#d4737f 55%,#c05f6d)",
                        color: "#fff",
                        paddingTop: "1.4%",
                        paddingBottom: "1.4%",
                        boxShadow: "0 1.5px 3px -1px rgba(212,115,127,0.7)",
                      }
                    : { backgroundColor: PANEL, border: `0.5px solid ${LINE2}`, color: INK2, paddingTop: "1.4%", paddingBottom: "1.4%" }
                }
              >
                {t}
              </span>
            ))}
          </div>

          {/* сетка: время + 3 мастера */}
          <section
            className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-[3px]"
            style={{ backgroundColor: PANEL, border: `0.5px solid ${LINE}`, boxShadow: "0 2px 6px -3px rgba(67,48,47,0.3)" }}
          >
            <div
              className="flex flex-none items-center px-[2.6%] font-mono text-[1.7px] uppercase"
              style={{ borderBottom: `0.5px solid ${LINE}`, backgroundColor: SCREEN, paddingTop: "2%", paddingBottom: "2%", letterSpacing: "0.1em", color: INK2 }}
            >
              <span className="w-[14%] flex-none">время</span>
              {lanes.map((n) => (
                <span key={n} className="flex flex-1 items-center justify-center gap-[2px]">
                  <i
                    className="grid h-[3.6px] w-[3.6px] flex-none place-items-center rounded-full text-[1.7px] font-bold not-italic"
                    style={{ backgroundColor: ROSE_SOFT, border: "0.5px solid rgba(212,115,127,0.4)", color: ROSE_D }}
                  >
                    {n[0]}
                  </i>
                  {n}
                </span>
              ))}
            </div>

            {slotRows.map((t, s) => (
              <div
                key={t}
                className="flex flex-1 items-stretch"
                style={{ borderBottom: s === slotRows.length - 1 ? "none" : `0.5px solid ${LINE}` }}
              >
                <span
                  className="flex w-[14%] flex-none items-center justify-end px-[2.6%] font-mono text-[1.7px]"
                  style={{ backgroundColor: SCREEN, color: INK2, borderRight: `0.5px solid ${LINE}` }}
                >
                  {t}
                </span>
                {lanes.map((n, m) => {
                  const busy = busyCells.find(([bm, bs]) => bm === m && bs === s);
                  return (
                    <div
                      key={n}
                      className="relative min-w-0 flex-1"
                      style={{ borderLeft: `0.5px solid ${LINE}` }}
                    >
                      {busy ? (
                        <div
                          className="absolute inset-0 flex flex-col justify-center gap-[0.6px] overflow-hidden rounded-[2px] px-[7%]"
                          style={{ inset: "7% 4%", backgroundColor: BUSY, border: `0.5px solid ${LINE}` }}
                        >
                          <b className="truncate text-[1.85px] font-semibold" style={{ color: INK2 }}>
                            {busy[2]}
                          </b>
                          <span className="font-mono text-[1.5px]" style={{ color: INK3 }}>
                            занято
                          </span>
                        </div>
                      ) : null}
                      {m === 0 && s === 1 ? (
                        /* наша запись — приземляется после wizard (mini-event) */
                        <div
                          className="mini-event absolute flex flex-col justify-center gap-[0.6px] overflow-hidden rounded-[2px] px-[7%]"
                          style={{
                            inset: "7% 4%",
                            backgroundColor: ROSE_SOFT,
                            border: "0.5px solid rgba(212,115,127,0.55)",
                            animationDuration: "9s",
                            willChange: "transform, opacity",
                          }}
                        >
                          <b className="truncate text-[1.85px] font-bold" style={{ color: ROSE_D }}>
                            Окрашивание
                          </b>
                          <span className="font-mono text-[1.5px]" style={{ color: ROSE_D }}>
                            № 218
                          </span>
                        </div>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            ))}
          </section>

          {/* легенда */}
          <div className="flex flex-none items-center gap-[5px] font-mono text-[1.8px]" style={{ paddingTop: "2.2%", color: INK2 }}>
            <i className="block h-[2.6px] w-[2.6px] rounded-[1px] not-italic" style={{ backgroundColor: BUSY, border: `0.5px solid ${LINE2}` }} />
            занято
            <span>·</span>
            <i className="block h-[2.6px] w-[2.6px] rounded-[1px] not-italic" style={{ backgroundColor: ROSE_SOFT, border: "0.5px solid rgba(212,115,127,0.55)" }} />
            запись из бота
          </div>
        </div>
      </div>
    </div>
  );
}

/* SalesPulseScene — app-режим: статичный кадр штаба рассылок.
   Петля: прогресс-бар отправки наполняется (mini-bar), затем
   влетает A/B-вердикт (mini-verdict) и на варианте B вспыхивает
   кольцо победителя (mini-win) — без скролла. */

function SalesPulseScene() {
  const BG = "#14161a";
  const PANEL = "#1a1d24";
  const PANEL2 = "#161920";
  const INK = "#ece7e1";
  const INK2 = "#9a948c";
  const INK3 = "#6b6660";
  const LINE = "rgba(236,231,225,0.10)";
  const LINE2 = "rgba(236,231,225,0.22)";
  const MAND = "#ff8c42";
  const MAND_SOFT = "rgba(255,140,66,0.12)";

  const segments = [
    { name: "Спящие", desc: "не покупали 60+ дней", count: "3 200", on: true },
    { name: "VIP", desc: "5+ заказов, чек выше среднего", count: "1 850", on: false },
    { name: "Сезонные", desc: "покупали прошлой зимой", count: "2 700", on: true },
    { name: "Новинки · техника", desc: "смотрели электронику", count: "4 650", on: false },
  ];

  const counters: Array<[string, string, boolean?]> = [
    ["5 900", "отправлено"],
    ["5 776", "доставлено"],
    ["4 274", "открыто"],
    ["352", "заказано", true],
  ];

  const bizKpis: Array<[string, string]> = [
    ["+35%", "повторных заказов"],
    ["74%", "открываемость"],
    ["6,1%", "конверсия в заказ"],
    ["10 мин", "сбор кампании"],
  ];

  return (
    <div
      className="relative flex h-full w-full flex-col overflow-hidden"
      style={{ backgroundColor: BG, color: INK }}
    >
      {/* Топбар */}
      <div
        className="flex flex-none items-center gap-[4px] px-[2.4%]"
        style={{ borderBottom: `0.5px solid ${LINE}`, backgroundColor: PANEL2, paddingTop: "1.9%", paddingBottom: "1.9%" }}
      >
        <span
          className="grid h-[6px] w-[6px] flex-none place-items-center rounded-[1.5px] font-mono text-[2.4px] font-bold"
          style={{ background: "linear-gradient(135deg,#ffa25e,#ff8c42 55%,#e06a1e)", color: "#16110b" }}
        >
          SP
        </span>
        <span className="text-[3.4px] font-extrabold tracking-[0.05em]">SALESPULSE</span>
        <span style={{ color: LINE2 }}>/</span>
        <span className="text-[2.6px]" style={{ color: INK3 }}>
          «Тёплый пол» · 12 400 клиентов
        </span>

        <div className="ml-auto flex flex-none items-center gap-[5px]">
          <span
            className="flex items-center gap-[2px] rounded-full px-[3px] text-[2.2px] font-semibold"
            style={{ border: "0.5px solid rgba(255,140,66,0.35)", backgroundColor: MAND_SOFT, color: MAND, paddingTop: "0.6%", paddingBottom: "0.6%" }}
          >
            <i className="mini-blink block h-[2.2px] w-[2.2px] rounded-full" style={{ backgroundColor: MAND }} />
            Celery · лимиты ✓
          </span>
          <span className="font-mono text-[2.2px]" style={{ color: INK3 }}>
            кампаний: <b style={{ color: MAND }}>14</b>
          </span>
        </div>
      </div>

      {/* Тело: три колонки штаба */}
      <div className="flex min-h-0 flex-1">
        {/* Сегменты */}
        <div
          className="flex min-h-0 w-[27%] flex-none flex-col gap-[2.2%] px-[2.2%]"
          style={{ borderRight: `0.5px solid ${LINE}`, backgroundColor: PANEL2, paddingTop: "2.2%", paddingBottom: "2.2%" }}
        >
          <div className="flex flex-none items-baseline justify-between px-[0.4%]">
            <span className="text-[2.6px] font-bold">Аудитория</span>
            <span className="font-mono text-[1.9px]" style={{ color: INK3 }}>
              12 400
            </span>
          </div>
          {segments.map((s) => (
            <div
              key={s.name}
              className="flex flex-none flex-col gap-[0.6px] rounded-[2.5px] px-[3%]"
              style={{
                paddingTop: "2.2%",
                paddingBottom: "2.2%",
                border: `0.5px solid ${s.on ? "rgba(255,140,66,0.55)" : LINE}`,
                backgroundColor: s.on ? MAND_SOFT : PANEL,
              }}
            >
              <div className="flex items-baseline justify-between gap-[3px]">
                <span className="min-w-0 truncate text-[2.3px] font-bold">{s.name}</span>
                <span className="flex-none font-mono text-[2.1px] font-bold" style={{ color: s.on ? MAND : INK2 }}>
                  {s.count}
                </span>
              </div>
              <span className="truncate text-[1.8px]" style={{ color: INK3 }}>
                {s.desc}
              </span>
            </div>
          ))}
          <p
            className="mt-auto flex-none rounded-[2px] px-[2.4%] font-mono text-[1.8px]"
            style={{ border: "0.5px dashed rgba(236,231,225,0.22)", color: INK2, paddingTop: "1.8%", paddingBottom: "1.8%" }}
          >
            клик — включить в кампанию
          </p>
        </div>

        {/* Конструктор */}
        <div className="flex min-w-0 flex-1 flex-col px-[2.4%]" style={{ paddingTop: "2.2%", paddingBottom: "2.2%" }}>
          <div className="flex flex-none items-baseline justify-between">
            <span className="text-[2.9px] font-bold">Штаб кампании</span>
            <span className="font-mono text-[1.9px]" style={{ color: INK3 }}>
              конструктор · A/B 50/50
            </span>
          </div>

          <div
            className="flex-none rounded-[3px] px-[3%]"
            style={{ border: `0.5px solid ${LINE}`, backgroundColor: PANEL, paddingTop: "2%", paddingBottom: "2%", marginTop: "2.2%" }}
          >
            <p className="font-mono text-[1.7px] uppercase" style={{ letterSpacing: "0.14em", color: INK3 }}>
              кому отправляем
            </p>
            <p className="text-[2.2px] font-semibold" style={{ marginTop: "0.8%" }}>
              Спящие + Сезонные · 5 900 клиентов
            </p>
          </div>

          {/* A/B-варианты */}
          <div className="grid flex-none grid-cols-2 gap-[2.4%]" style={{ marginTop: "2.4%" }}>
            {[
              { id: "A", tag: "50% · базовый", text: "Скидка −20% на всё до четверга! Успей согреться: teplypol.ru", stat: "открытий: 2 016 · 68%", win: false },
              { id: "B", tag: "50% · персональный", text: "Ваш тёплый пол ждёт — держим −20% по коду TEPLY20 ещё 3 дня", stat: "открытий: 2 258 · 77%", win: true },
            ].map((v) => (
              <div
                key={v.id}
                className="relative flex flex-col gap-[0.8%] rounded-[3px] px-[3%]"
                style={{
                  paddingTop: "2.2%",
                  paddingBottom: "2.2%",
                  border: `0.5px solid ${LINE}`,
                  backgroundColor: PANEL,
                  boxShadow: v.win ? "0 2px 6px -2px rgba(255,140,66,0.5)" : undefined,
                }}
              >
                <div className="flex flex-none items-center gap-[3px]">
                  <span
                    className="grid h-[4.6px] w-[4.6px] flex-none place-items-center rounded-[1.5px] font-mono text-[2.1px] font-bold"
                    style={v.win ? { background: "linear-gradient(135deg,#ffa25e,#ff8c42 55%,#e06a1e)", color: "#16110b" } : { border: `0.5px solid ${LINE2}`, color: INK2 }}
                  >
                    {v.id}
                  </span>
                  <span className="font-mono text-[1.7px]" style={{ color: INK3 }}>
                    {v.tag}
                  </span>
                </div>
                <p className="text-[2px] leading-[1.45]" style={{ color: INK }}>
                  {v.text}
                </p>
                <span className="mt-auto font-mono text-[1.7px]" style={{ color: v.win ? MAND : INK2 }}>
                  {v.stat}
                </span>
                {v.win ? (
                  /* кольцо победителя A/B (mini-win) */
                  <i
                    className="mini-win absolute inset-0 rounded-[3px]"
                    style={{
                      border: "0.8px solid rgba(255,140,66,0.8)",
                      boxShadow: "0 0 8px rgba(255,140,66,0.4)",
                      animationDuration: "9s",
                      willChange: "opacity",
                    }}
                  />
                ) : null}
              </div>
            ))}
          </div>

          <span
            className="flex-none rounded-[2.5px] text-center text-[2.6px] font-extrabold"
            style={{
              background: "linear-gradient(135deg,#ffa25e,#ff8c42 55%,#e06a1e)",
              color: "#16110b",
              paddingTop: "2.2%",
              paddingBottom: "2.2%",
              marginTop: "2.4%",
              boxShadow: "0 2px 5px -2px rgba(255,140,66,0.6)",
            }}
          >
            Запустить кампанию
          </span>

          <p
            className="flex-none rounded-[2px] px-[3%] font-mono text-[1.8px]"
            style={{ border: "0.5px dashed rgba(236,231,225,0.22)", backgroundColor: BG, color: INK2, paddingTop: "1.8%", paddingBottom: "1.8%", marginTop: "2.2%" }}
          >
            кампания завершена · 5 900 отправлено · вердикт записан в Redis
          </p>
        </div>

        {/* Живая статистика */}
        <div
          className="flex min-h-0 w-[30%] flex-none flex-col px-[2.2%]"
          style={{ borderLeft: `0.5px solid ${LINE}`, paddingTop: "2.2%", paddingBottom: "2.2%" }}
        >
          <div className="flex flex-none items-baseline justify-between">
            <span className="text-[2.6px] font-bold">Прогресс отправки</span>
            <span className="font-mono text-[1.9px]" style={{ color: MAND }}>
              100%
            </span>
          </div>

          {/* прогресс-бар: наполняется (mini-bar) */}
          <div
            className="flex-none overflow-hidden rounded-full"
            style={{ border: `0.5px solid ${LINE}`, backgroundColor: PANEL, height: "3%", marginTop: "2.4%" }}
          >
            <i
              className="mini-bar block h-full w-full rounded-full"
              style={{
                background: "linear-gradient(135deg,#ffa25e,#ff8c42 55%,#e06a1e)",
                transform: "scaleX(1)",
                transformOrigin: "left",
                animationDuration: "9s",
                willChange: "transform, opacity",
              }}
            />
          </div>

          {/* счётчики финального кадра */}
          <div className="grid flex-none grid-cols-2 gap-[2.2%]" style={{ marginTop: "2.4%" }}>
            {counters.map(([v, l, hot]) => (
              <div
                key={l}
                className="flex flex-col rounded-[2.5px] px-[3.4%]"
                style={{ paddingTop: "1.9%", paddingBottom: "2.2%", border: `0.5px solid ${LINE}`, backgroundColor: PANEL }}
              >
                <b className="font-mono text-[3px] font-bold" style={{ color: hot ? MAND : INK }}>
                  {v}
                </b>
                <span className="text-[1.8px]" style={{ color: INK3 }}>
                  {l}
                </span>
              </div>
            ))}
          </div>

          {/* A/B-вердикт (влетает, mini-verdict) */}
          <div
            className="mini-verdict flex flex-none items-center gap-[3px] rounded-[2.5px] px-[3%]"
            style={{
              border: "0.5px solid rgba(255,140,66,0.55)",
              backgroundColor: MAND_SOFT,
              paddingTop: "2%",
              paddingBottom: "2%",
              marginTop: "2.4%",
              animationDuration: "9s",
              willChange: "transform, opacity",
            }}
          >
            <span
              className="grid h-[4.6px] w-[4.6px] flex-none place-items-center rounded-[1.5px] font-mono text-[2.1px] font-bold"
              style={{ background: "linear-gradient(135deg,#ffa25e,#ff8c42 55%,#e06a1e)", color: "#16110b" }}
            >
              B
            </span>
            <p className="text-[1.9px] leading-[1.4]" style={{ color: INK2 }}>
              <b style={{ color: INK }}>A/B-вердикт: вариант B</b> ·{" "}
              <span style={{ color: MAND, fontWeight: 700 }}>+12%</span> открытий — масштабируем
            </p>
          </div>

          {/* KPI кейса */}
          <div className="mt-auto grid flex-none grid-cols-2 gap-[2.2%]" style={{ paddingTop: "2.4%" }}>
            {bizKpis.map(([v, l]) => (
              <div
                key={l}
                className="flex flex-col rounded-[2.5px] px-[3.4%]"
                style={{ paddingTop: "1.9%", paddingBottom: "2.2%", border: `0.5px solid ${LINE}`, backgroundColor: PANEL }}
              >
                <b className="font-mono text-[2.6px] font-bold" style={{ color: MAND }}>
                  {v}
                </b>
                <span className="text-[1.8px]" style={{ color: INK3 }}>
                  {l}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* SupportMindScene — app-режим: статичный кадр RAG-поддержки.
   Петля: вопрос клиента влетает в чат (mini-ask), статья базы
   знаний вспыхивает градиентом (mini-hit), RAG-ответ со сносками
   появляется (mini-rag), шкала уверенности наполняется
   (mini-conf), тикет эскалации приземляется в очереди
   (mini-ticket) — без скролла. */

function SupportMindScene() {
  const BG = "#fafafa";
  const PANEL = "#ffffff";
  const CHATBG = "#f4f5f7";
  const INK = "#16181d";
  const INK2 = "#5f646e";
  const INK3 = "#9aa0aa";
  const LINE = "rgba(22,24,29,0.08)";
  const LINE2 = "rgba(22,24,29,0.16)";
  const IND = "#6366f1";
  const GRAD = "linear-gradient(135deg,#6366f1,#a855f7 50%,#ec4899)";
  const GRAD_SOFT = "linear-gradient(90deg,rgba(99,102,241,0.1),rgba(236,72,153,0.1))";

  const articles = [
    { id: "ст. 12", title: "ЗоЗПП · возврат надлежащего качества", hit: true },
    { id: "ст. 14", title: "ЗоЗПП · возмещение убытков", hit: false },
    { id: "ст. 18", title: "ЗоЗПП · технически сложные товары", hit: false },
    { id: "FAQ-3", title: "Статусы и сроки доставки", hit: false },
    { id: "FAQ-9", title: "Возврат средств: сроки и способы", hit: false },
  ];

  const kpis = [
    ["70%", "без человека"],
    ["41 сек", "ответ бота"],
    ["6 200", "вопросов/мес"],
    ["4,8", "оценка"],
  ];

  return (
    <div
      className="relative flex h-full w-full flex-col overflow-hidden"
      style={{ backgroundColor: BG, color: INK }}
    >
      {/* Топбар */}
      <div
        className="flex flex-none items-center gap-[4px] px-[2.4%]"
        style={{ borderBottom: `0.5px solid ${LINE}`, backgroundColor: PANEL, paddingTop: "1.9%", paddingBottom: "1.9%" }}
      >
        <span
          className="grid h-[6px] w-[6px] flex-none place-items-center rounded-[1.5px] font-mono text-[2.4px] font-bold"
          style={{ background: GRAD, color: "#fff" }}
        >
          SM
        </span>
        <span className="text-[3.4px] font-extrabold tracking-[0.05em]">SUPPORTMIND</span>
        <span style={{ color: LINE2 }}>/</span>
        <span className="text-[2.6px]" style={{ color: INK3 }}>
          «Технолавка» · база 84 документов
        </span>

        <div className="ml-auto flex flex-none items-center gap-[5px]">
          <span
            className="flex items-center gap-[2px] rounded-full px-[3px] text-[2.2px] font-semibold"
            style={{ border: "0.5px solid rgba(99,102,241,0.35)", backgroundColor: "rgba(99,102,241,0.08)", color: IND, paddingTop: "0.6%", paddingBottom: "0.6%" }}
          >
            <i className="mini-blink block h-[2.2px] w-[2.2px] rounded-full" style={{ backgroundColor: IND }} />
            RAG · 70% без человека
          </span>
          <span className="font-mono text-[2.2px]" style={{ color: INK3 }}>
            тикетов: <b style={{ color: "#ec4899" }}>4</b>
          </span>
        </div>
      </div>

      {/* Тело: диалог + операционная панель */}
      <div className="flex min-h-0 flex-1">
        {/* Диалог */}
        <div
          className="flex min-h-0 w-[44%] flex-none flex-col px-[2.4%]"
          style={{ borderRight: `0.5px solid ${LINE}`, backgroundColor: PANEL, paddingTop: "2%", paddingBottom: "2%" }}
        >
          <div className="flex flex-none items-center gap-[3px]" style={{ paddingBottom: "1.8%", borderBottom: `0.5px solid ${LINE}` }}>
            <span
              className="grid h-[7px] w-[7px] flex-none place-items-center rounded-[2px] text-[2.2px] font-extrabold"
              style={{ background: GRAD, color: "#fff" }}
            >
              SM
            </span>
            <div className="flex min-w-0 flex-col">
              <b className="text-[2.5px]">Поддержка SupportMind</b>
              <span className="font-mono text-[1.7px]" style={{ color: INK3 }}>
                бот · порог 60%
              </span>
            </div>
            <span className="ml-auto font-mono text-[1.7px]" style={{ color: INK3 }}>
              13.11
            </span>
          </div>

          <div className="flex min-h-0 flex-1 flex-col gap-[2.4%]" style={{ paddingTop: "2.4%" }}>
            {/* вопрос клиента (mini-ask) */}
            <div
              className="mini-ask flex-none self-end rounded-[4px] rounded-br-[1.5px] px-[3%]"
              style={{
                background: GRAD,
                color: "#fff",
                paddingTop: "2%",
                paddingBottom: "2%",
                animationDuration: "9s",
                willChange: "transform, opacity",
              }}
            >
              <b className="text-[2.1px]">Можно ли вернуть товар после 14 дней?</b>
            </div>

            {/* RAG-ответ со сносками (mini-rag) */}
            <div
              className="mini-rag flex-none self-start rounded-[4px] rounded-bl-[1.5px] px-[3%]"
              style={{
                backgroundColor: PANEL,
                border: `0.5px solid ${LINE}`,
                boxShadow: "0 1.5px 4px -2px rgba(22,24,29,0.2)",
                paddingTop: "2%",
                paddingBottom: "2%",
                animationDuration: "9s",
                willChange: "transform, opacity",
              }}
            >
              <p className="text-[1.95px] leading-[1.45]">
                Да, но с оговорками: надлежащего качества — только до 14 дней (ст. 12). После — если это брак: принимаем и возвращаем деньги или меняем (ст. 14).
              </p>
              <div className="flex flex-none flex-wrap items-center gap-[2px]" style={{ marginTop: "1.4%" }}>
                {["ст. 12", "ст. 14", "FAQ-9"].map((h) => (
                  <span
                    key={h}
                    className="rounded-full font-mono text-[1.6px] font-bold"
                    style={{ background: GRAD_SOFT, border: "0.5px solid rgba(99,102,241,0.3)", color: IND, paddingTop: "0.7%", paddingBottom: "0.7%", paddingLeft: "2.4%", paddingRight: "2.4%" }}
                  >
                    {h}
                  </span>
                ))}
              </div>
              {/* шкала уверенности (mini-conf) */}
              <div className="flex items-center gap-[3px]" style={{ marginTop: "1.6%", borderTop: `0.5px dashed ${LINE2}`, paddingTop: "1.4%" }}>
                <span className="font-mono text-[1.6px]" style={{ color: INK2 }}>
                  уверенность: <b style={{ color: INK }}>92%</b>
                </span>
                <div className="relative h-[3px] flex-1 overflow-hidden rounded-full" style={{ backgroundColor: CHATBG, border: `0.5px solid ${LINE}` }}>
                  <i
                    className="mini-conf block h-full w-full rounded-full"
                    style={{
                      background: GRAD,
                      transform: "scaleX(0.92)",
                      transformOrigin: "left",
                      animationDuration: "9s",
                      willChange: "transform, opacity",
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* чипсы вопросов */}
          <div className="flex flex-none flex-wrap items-center gap-[1.4%]" style={{ paddingTop: "1.8%", borderTop: `0.5px solid ${LINE}` }}>
            <span
              className="rounded-full px-[2.6%] text-[1.7px] font-semibold"
              style={{ border: `0.5px solid ${LINE2}`, color: INK2, paddingTop: "1.2%", paddingBottom: "1.2%" }}
            >
              Где мой заказ № 4812?
            </span>
            <span
              className="rounded-full px-[2.6%] text-[1.7px] font-semibold"
              style={{ border: "0.5px solid rgba(99,102,241,0.55)", color: IND, paddingTop: "1.2%", paddingBottom: "1.2%", backgroundColor: "rgba(99,102,241,0.06)" }}
            >
              Можно ли вернуть товар…
            </span>
          </div>
        </div>

        {/* Операционная панель */}
        <div className="flex min-w-0 flex-1 flex-col px-[2.2%]" style={{ paddingTop: "2%", paddingBottom: "2%" }}>
          <div className="flex flex-none items-baseline justify-between">
            <span className="text-[2.7px] font-bold">База знаний</span>
            <span className="font-mono text-[1.9px]" style={{ color: INK3 }}>
              совпадений: 3
            </span>
          </div>

          <section
            className="flex min-h-0 flex-1 flex-col gap-[1.6%] overflow-hidden rounded-[3px] p-[2%]"
            style={{ border: `0.5px solid ${LINE}`, backgroundColor: PANEL, boxShadow: "0 2px 6px -3px rgba(22,24,29,0.15)", marginTop: "2%" }}
          >
            {articles.map((a) => (
              <div
                key={a.id}
                className="relative flex-none overflow-hidden rounded-[2px] px-[2.6%]"
                style={{ border: `0.5px solid ${LINE}`, backgroundColor: BG, paddingTop: "1.6%", paddingBottom: "1.6%", paddingLeft: "3.6%" }}
              >
                <span
                  className="absolute left-0 rounded-full"
                  style={{ top: "14%", bottom: "14%", width: "1.2px", backgroundColor: LINE2 }}
                />
                <div className="flex items-baseline gap-[3px]">
                  <span className="font-mono text-[1.7px] font-bold" style={{ color: INK3 }}>
                    {a.id}
                  </span>
                  <b className="min-w-0 truncate text-[1.95px] font-semibold">{a.title}</b>
                  {a.hit ? (
                    <span
                      className="ml-auto flex-none rounded-full px-[1.8%] font-mono text-[1.5px] font-bold"
                      style={{ background: GRAD, color: "#fff", paddingTop: "0.5%", paddingBottom: "0.5%" }}
                    >
                      top-1
                    </span>
                  ) : null}
                </div>
                {a.hit ? (
                  /* градиентная вспышка совпадения (mini-hit) */
                  <i
                    className="mini-hit absolute inset-0"
                    style={{
                      background: GRAD_SOFT,
                      boxShadow: "inset 0 0 0 0.5px rgba(99,102,241,0.5)",
                      animationDuration: "9s",
                      willChange: "opacity",
                    }}
                  />
                ) : null}
              </div>
            ))}
          </section>

          <div className="flex flex-none items-baseline justify-between" style={{ marginTop: "2.2%" }}>
            <span className="text-[2.7px] font-bold">Очередь эскалаций</span>
            <span className="font-mono text-[1.9px]" style={{ color: INK3 }}>
              менеджеры: 3 онлайн
            </span>
          </div>

          <section
            className="flex flex-none flex-col gap-[1.6%] rounded-[3px] p-[2%]"
            style={{ border: `0.5px solid ${LINE}`, backgroundColor: PANEL, boxShadow: "0 2px 6px -3px rgba(22,24,29,0.15)", marginTop: "1.8%" }}
          >
            <div
              className="relative flex-none overflow-hidden rounded-[2px] px-[3%]"
              style={{
                border: "0.5px solid rgba(236,72,153,0.5)",
                background: "linear-gradient(90deg,rgba(236,72,153,0.08),rgba(99,102,241,0.06))",
                paddingTop: "1.8%",
                paddingBottom: "1.8%",
              }}
            >
              <div className="flex items-center gap-[3px]">
                <span className="font-mono text-[1.8px] font-bold">E-100</span>
                <span
                  className="ml-auto rounded-full px-[2%] font-mono text-[1.5px] font-bold"
                  style={{ backgroundColor: INK, color: "#fff", paddingTop: "0.5%", paddingBottom: "0.5%" }}
                >
                  высокий
                </span>
              </div>
              <p className="text-[1.9px] font-semibold">брак + компенсация доставки — Игорь С.</p>
              <span className="font-mono text-[1.6px]" style={{ color: INK3 }}>
                уверенность 34% · диалог передан
              </span>
              {/* тикет приземляется в очередь (mini-ticket) */}
              <i
                className="mini-ticket absolute inset-0 rounded-[2px]"
                style={{
                  backgroundColor: PANEL,
                  border: `0.5px solid ${LINE}`,
                  animationDuration: "9s",
                  willChange: "opacity",
                }}
              />
            </div>
            <div
              className="flex-none rounded-[2px] px-[3%]"
              style={{ border: `0.5px solid ${LINE}`, backgroundColor: BG, paddingTop: "1.8%", paddingBottom: "1.8%" }}
            >
              <div className="flex items-center gap-[3px]">
                <span className="font-mono text-[1.8px] font-bold">E-099</span>
                <span
                  className="ml-auto rounded-full px-[2%] font-mono text-[1.5px] font-bold"
                  style={{ border: `0.5px solid ${LINE2}`, color: INK2, paddingTop: "0.5%", paddingBottom: "0.5%" }}
                >
                  в работе
                </span>
              </div>
              <p className="text-[1.9px] font-semibold">спор о сроках доставки — Мария К.</p>
              <span className="font-mono text-[1.6px]" style={{ color: INK3 }}>
                создан сегодня · 09:12
              </span>
            </div>
          </section>

          {/* KPI кейса */}
          <div className="mt-auto grid flex-none grid-cols-4 gap-[2%]" style={{ paddingTop: "2.2%" }}>
            {kpis.map(([v, l], i) => (
              <div
                key={l}
                className="flex flex-col rounded-[2.5px] px-[2.6%]"
                style={{ paddingTop: "1.9%", paddingBottom: "2.2%", border: `0.5px solid ${LINE}`, backgroundColor: PANEL }}
              >
                <b
                  className="font-mono text-[2.6px] font-bold"
                  style={i === 0 ? { background: GRAD, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" } : { color: INK }}
                >
                  {v}
                </b>
                <span className="text-[1.7px]" style={{ color: INK3 }}>
                  {l}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────── Реестр и вход ───────────────────────── */

const SCENES: Record<string, ComponentType> = {
  "nova-coffee": NovaScene,
  "siberia-legal": LegalScene,
  "fitpulse-gym": GymScene,
  "taskforge": TaskForgeScene,
  "stockeye": StockEyeScene,
  "bookshelf": BookShelfScene,
  "garageflow": GarageFlowScene,
  "pipe-connect": PipeConnectScene,
  "data-harvest": DataHarvestScene,
  "beautydesk-bot": BeautyDeskScene,
  "salespulse-bot": SalesPulseScene,
  "supportmind-bot": SupportMindScene,
};

/** App-режим (веб-приложения): статичный кадр интерфейса + сценарный LOOP,
 *  без авто-скролла страницы */
const APP_MODES = new Set(["taskforge", "stockeye", "bookshelf", "garageflow", "pipe-connect", "data-harvest", "beautydesk-bot", "salespulse-bot", "supportmind-bot"]);

/** У каждой миниатюры своя фаза лупа — карточки не махают синхронно */
const LOOPS: Record<string, { dur: string; delay: string }> = {
  "nova-coffee": { dur: "11s", delay: "0s" },
  "siberia-legal": { dur: "13s", delay: "-4.5s" },
  "fitpulse-gym": { dur: "12.5s", delay: "-5.5s" },
};

export function hasMiniature(id: string) {
  return id in SCENES;
}

/* ───────────────────────── Вход в сцену ───────────────────────── */

export default function ProjectMiniature({ id, accentIndex }: { id: string; accentIndex: number }) {
  const Scene = SCENES[id];
  const hostRef = useRef<HTMLDivElement>(null);

  // Анимации миниатюры крутятся только пока карточка видима.
  // Наблюдатель живёт рядом со сценой — модалка тоже получает is-visible
  // без пересканирования всего документа при открытии.
  useEffect(() => {
    const el = hostRef.current;
    if (!el || !Scene) return;
    const io = new IntersectionObserver(
      ([entry]) => el.classList.toggle("is-visible", entry.isIntersecting),
      { rootMargin: "60px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [Scene]);

  // Нет сцены — генеративный плейсхолдер (пока остальные услуги без миниатюр)
  if (!Scene) {
    return (
      <div
        className="absolute inset-0"
        style={{ backgroundImage: gradientBg(accentIndex) } as CSSProperties}
      />
    );
  }

  const loop = LOOPS[id] ?? { dur: "10s", delay: "0s" };

  // App-сцены (веб-приложения): интерфейс не скроллится — статичный кадр,
  // жизнь идёт сценарными LOOP-ами внутри сцены (mini-fly-x, mini-pop)
  return (
    <div ref={hostRef} aria-hidden data-mini-scroll className="absolute inset-0 overflow-hidden">
      {APP_MODES.has(id) ? (
        <Scene />
      ) : (
        /* Страница выше окна (~190%) — прокручивается ключом mini-scroll */
        <div
          className="mini-scroll relative flex h-[190%] w-full flex-col"
          style={{ animationDuration: loop.dur, animationDelay: loop.delay }}
        >
          <Scene />
        </div>
      )}
    </div>
  );
}
