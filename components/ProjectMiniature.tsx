// Миниатюры кейсов («Сайты под ключ»): настоящие мини-лендинги —
// с реальным текстом, навигацией, ценами, секциями и футером,
// как настоящий скриншот сайта, умещённый в карточку (кегль ~4–6px).
// Страница сцены выше окна (~190%) и плавно прокручивается ключом
// mini-scroll — выглядит как живая запись скролла сайта.
// Анимации только transform/opacity, стартует IntersectionObserver-ом
// (класс is-visible), вне экрана — пауза; reduced motion — статика.
// Фото почти нет: NOVA показывает реальные снимки меню
// (/works/nova-coffee/img), остальное — многослойные градиенты и фигуры.

import type { ComponentType, CSSProperties } from "react";
import { gradientBg } from "@/lib/gradients";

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
            обжарка · каждый вторник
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
            { n: "Эспрессо", d: "Двойной шот из свежего обжара Эфиопии · 40 мл", p: "120 ₽", img: "/works/nova-coffee/img/menu-espresso.jpg" },
            { n: "Капучино", d: "Микропенка, корица сверху · 250 мл", p: "180 ₽", img: "/works/nova-coffee/img/menu-cappuccino.jpg" },
            { n: "Раф ореховый", d: "Фундучная паста, ваниль, плотное молоко · 300 мл", p: "210 ₽", img: "/works/nova-coffee/img/menu-raf.jpg" },
            { n: "Кольд-брю", d: "18 часов холодной экстракции, лёд · 300 мл", p: "190 ₽", img: "/works/nova-coffee/img/menu-coldbrew.jpg" },
            { n: "Круассан", d: "Слоёный, с хрустом — печём каждое утро · 1 шт", p: "150 ₽", img: "/works/nova-coffee/img/menu-croissant.jpg" },
            { n: "Чизкейк карамельный", d: "Сливочный, с домашним топпингом · 120 г", p: "260 ₽", img: "/works/nova-coffee/img/menu-cheesecake.jpg" },
          ].map((it) => (
            <div
              key={it.n}
              className="flex flex-col overflow-hidden rounded-md border border-[#2b1c10]/10 bg-white shadow-[0_2px_6px_rgba(43,28,16,0.07)]"
            >
              <img src={it.img} alt="" loading="lazy" decoding="async" className="h-7 w-full shrink-0 object-cover" />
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

/* ───────────── Siberia Legal — тёмный премиум ───────────── */

function LegalScene() {
  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#0c0c10] text-white/85">
      {/* Навигация */}
      <div className="flex items-center justify-between px-[4%] pt-[3%]">
        <span className="font-display text-[5.5px] font-extrabold tracking-[0.14em] text-white">SIBERIA LEGAL</span>
        <div className="flex items-center gap-1.5 text-[4.5px] text-white/55">
          <span>Услуги</span>
          <span>Кейсы</span>
          <span>Команда</span>
          <span className="rounded-full bg-gold px-1.5 py-[2px] font-semibold text-ink">Консультация</span>
        </div>
      </div>

      {/* Хиро + цифры */}
      <div className="px-[4%]">
        <p className="font-mono text-[4px] uppercase tracking-[0.25em] text-gold/80">
          юридическая фирма · с 2014 года
        </p>
        <h2 className="mt-1 max-w-[88%] font-display text-[10px] font-black uppercase leading-[1.15] text-white">
          Юридическая защита вашего бизнеса
        </h2>
        <p className="mt-1 text-[4.5px] text-white/55">
          Корпоративное право · Налоговые споры · Абонентское обслуживание
        </p>
        <div className="mt-2 flex gap-3">
          {["12 лет практики", "300+ выигранных дел", "98% споров — в нашу пользу"].map((s) => (
            <span key={s} className="font-mono text-[4px] text-white/70">
              <span className="mr-0.5 text-gold">◆</span>
              {s}
            </span>
          ))}
        </div>
      </div>

      {/* Кейсы с суммами */}
      <div className="px-[4%]">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-[7px] font-bold text-white">Свежие кейсы</h3>
          <span className="text-[4.5px] text-gold/80">все кейсы →</span>
        </div>
        <div className="mt-1.5 grid grid-cols-2 gap-1.5">
          {[
            { t: "Взыскание 12,4 млн ₽ с подрядчика", c: "хозяйственный спор" },
            { t: "Доначисления налоговой сняты полностью", c: "налоги" },
            { t: "Возвращён отказной вычет на 4,8 млн ₽", c: "налоги" },
            { t: "Компании возвращена доля через суд", c: "корпоративное право" },
          ].map((k) => (
            <div key={k.t} className="rounded-md border border-white/10 bg-white/[0.03] p-2">
              <span className="mb-1 block h-[2px] w-6 rounded-full bg-gold" />
              <p className="text-[4.5px] font-semibold leading-[1.5] text-white/90">{k.t}</p>
              <p className="mt-1 text-[4px] text-white/40">{k.c}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Форма консультации */}
      <div className="mx-[4%] rounded-md border border-white/10 bg-white/[0.04] p-2.5">
        <p className="text-[5px] font-semibold text-white/90">Бесплатная консультация — 30 минут</p>
        <div className="mt-1.5 flex items-center gap-1.5">
          <span className="block h-4 flex-1 rounded-full border border-white/15 bg-black/40" />
          <span className="rounded-full bg-gold px-2 py-[3px] text-[4.5px] font-bold text-ink">Записаться</span>
        </div>
        <p className="mt-1 text-[4px] text-white/35">Отвечаем в течение часа · без спама</p>
      </div>

      {/* Футер */}
      <div className="flex items-center justify-between border-t border-white/10 px-[4%] py-[2.5%] text-[4px] text-white/35">
        <span className="text-[4.5px] text-white/70">© 2026 Siberia Legal</span>
        <span>Корпоративные споры · арбитраж · сделки</span>
      </div>
    </div>
  );
}

/* ───────────── FitPulse Gym — энергичный фитнес-клуб ───────────── */

const GYM_RED = "#ff4d3d";

function GymScene() {
  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#0f0f10] text-white/85">
      {/* Навигация */}
      <div className="flex items-center justify-between px-[4%] pt-[3%]">
        <span className="font-display text-[5.5px] font-extrabold tracking-[0.1em] text-white">
          FIT<span style={{ color: GYM_RED }}>PULSE</span>
        </span>
        <div className="flex items-center gap-1.5 text-[4.5px] text-white/55">
          <span>Расписание</span>
          <span>Тренеры</span>
          <span>Тарифы</span>
          <span
            className="rounded-full px-1.5 py-[2px] font-semibold text-white"
            style={{ backgroundColor: GYM_RED }}
          >
            Записаться
          </span>
        </div>
      </div>

      {/* Хиро */}
      <div className="px-[4%]">
        <h2 className="max-w-[94%] font-display text-[10px] font-black uppercase leading-[1.1] text-white">
          Тренируйся, когда удобно тебе
        </h2>
        <p className="mt-1 text-[4.5px] text-white/55">
          Бассейн, тренажёрный зал и групповые — с 07:00 до 23:00 без выходных
        </p>
        <div className="mt-2 flex items-center gap-1.5">
          <span
            className="rounded-full px-2 py-[3px] text-[4.5px] font-bold text-white"
            style={{ backgroundColor: GYM_RED }}
          >
            Первая тренировка — бесплатно
          </span>
          <span className="rounded-full border border-white/20 px-2 py-[3px] text-[4.5px] text-white/70">Тарифы</span>
        </div>
      </div>

      {/* Расписание недели */}
      <div className="px-[4%]">
        <h3 className="font-display text-[7px] font-bold text-white">Расписание недели</h3>
        <div className="mt-1.5 space-y-1">
          {[
            { d: "ПН", h: "08:00", t: "Кроссфит · зал 2", n: "мало мест" },
            { d: "ВТ", h: "19:30", t: "Йога-флоу", n: "5 из 12" },
            { d: "ЧТ", h: "10:00", t: "Плавание для взрослых", n: "места есть" },
            { d: "ПТ", h: "21:00", t: "Функциональная тренировка", n: "3 из 10" },
          ].map((r) => (
            <div key={r.d} className="flex items-center gap-2 rounded-md bg-white/[0.04] px-1.5 py-[4px]">
              <span
                className="rounded-[3px] border px-1 py-[1px] font-mono text-[4px] text-white/70"
                style={{ borderColor: "rgba(255,77,61,0.4)" }}
              >
                {r.d}
              </span>
              <span className="font-mono text-[4.5px]" style={{ color: GYM_RED }}>
                {r.h}
              </span>
              <span className="text-[4.5px] text-white/75">{r.t}</span>
              <span className="ml-auto text-[4px] text-white/35">{r.n}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Тарифы */}
      <div className="px-[4%]">
        <h3 className="font-display text-[7px] font-bold text-white">Тарифы</h3>
        <div className="mt-1.5 grid grid-cols-3 gap-1.5">
          {[
            { n: "Разовый", p: "450 ₽", s: "1 посещение", hot: false },
            { n: "Месяц", p: "3 900 ₽", s: "без лимитов", hot: true },
            { n: "Полгода", p: "19 900 ₽", s: "заморозка 30 дней", hot: false },
          ].map((tm) => (
            <div
              key={tm.n}
              className={`rounded-md p-2 ${
                tm.hot ? "bg-[#ff4d3d]" : "border border-white/15 bg-white/[0.04]"
              }`}
            >
              <p className="text-[4.5px] font-bold text-white/90">
                {tm.n}
                {tm.hot && <span className="ml-0.5 text-[3.5px] opacity-80">хит</span>}
              </p>
              <p className="font-mono text-[6px] font-bold text-white">{tm.p}</p>
              <p className="mt-0.5 text-[4px] text-white/60">{tm.s}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA-строка */}
      <div className="flex items-center justify-between px-[4%]">
        <p className="text-[5px] font-semibold text-white/85">Осталось 6 слотов на пробную — в эту субботу</p>
        <span
          className="mini-pulse rounded-full px-2 py-[3px] text-[4.5px] font-bold text-white"
          style={{ backgroundColor: GYM_RED }}
        >
          Записаться на пробную
        </span>
      </div>

      {/* Футер */}
      <div className="flex items-center justify-between border-t border-white/10 px-[4%] py-[2.5%] text-[4px] text-white/35">
        <span className="text-[4.5px] text-white/70">© 2026 FitPulse</span>
        <span>Советская, 64 · ежедневно 07–23</span>
      </div>
    </div>
  );
}

/* ───────────── Aurora Realty — каталог недвижимости ───────────── */

function RealtyScene() {
  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#f4f6f9] text-[#16202c]">
      {/* Навигация */}
      <div className="flex items-center justify-between px-[4%] pt-[3%]">
        <span className="font-display text-[5.5px] font-extrabold tracking-[0.12em]">AURORA REALTY</span>
        <div className="flex items-center gap-1.5 text-[4.5px] text-[#4a5a6a]">
          <span>Каталог</span>
          <span>Ипотека</span>
          <span>О компании</span>
          <span className="rounded-full bg-[#2f6fde] px-1.5 py-[2px] font-semibold text-white">Показ в 2 клика</span>
        </div>
      </div>

      {/* Хиро + фильтры */}
      <div className="px-[4%]">
        <h2 className="max-w-[92%] font-display text-[10px] font-black leading-[1.15]">
          Квартиры в новостройках Новосибирска
        </h2>
        <p className="mt-1 text-[4.5px] text-[#4a5a6a]">240 объектов · с отделкой · ипотека от 5,9%</p>
        <div className="mt-2 flex gap-1">
          {["Квартиры", "Дома", "Коммерция", "Парковки"].map((f, i) => (
            <span
              key={f}
              className={`rounded-full border px-1.5 py-[3px] text-[4.5px] font-medium ${
                i === 0
                  ? "border-[#2f6fde] bg-[#2f6fde] text-white"
                  : "border-[#16202c]/15 text-[#4a5a6a]"
              }`}
            >
              {f}
            </span>
          ))}
        </div>
      </div>

      {/* Каталог комплексов */}
      <div className="px-[4%]">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-[7px] font-bold">Популярные комплексы</h3>
          <span className="text-[4.5px] text-[#2f6fde]">весь каталог →</span>
        </div>
        <div className="mt-1.5 grid grid-cols-2 gap-1.5">
          {[
            { n: "ЖК «Северный парк»", p: "4 850 000 ₽", s: "45 м² · студия · сдача IV кв.", g: "from-[#9db8d8] via-[#5f83ad] to-[#2c4a6e]" },
            { n: "ЖК «Набережная 88»", p: "6 300 000 ₽", s: "68 м² · двушка · у реки", g: "from-[#8fd0f0] via-[#4da6d9] to-[#1d5c86]" },
            { n: "ЖК «Восход»", p: "3 990 000 ₽", s: "39 м² · старт продаж", g: "from-[#f2c07a] via-[#e08f3c] to-[#9a4d12]" },
            { n: "ЖК «Ленина, 7»", p: "9 900 000 ₽", s: "96 м² · бизнес-класс · центр", g: "from-[#3d5b8c] via-[#243b63] to-[#101d33]" },
          ].map((o) => (
            <div key={o.n} className="overflow-hidden rounded-md bg-white shadow-sm">
              <div className={`relative h-10 bg-gradient-to-br ${o.g}`}>
                <span className="absolute bottom-1 right-1 rounded bg-white/90 px-1 py-[1px] font-mono text-[4px] font-bold text-[#16202c]">
                  {o.p}
                </span>
              </div>
              <div className="px-1.5 py-1">
                <p className="text-[4.5px] font-semibold">{o.n}</p>
                <p className="mt-0.5 text-[4px] text-[#4a5a6a]">{o.s}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="flex items-center justify-between px-[4%]">
        <p className="text-[5px] font-semibold text-[#16202c]/85">Подберём квартиру за один показ</p>
        <span className="mini-pulse rounded-full bg-[#2f6fde] px-2 py-[3px] text-[4.5px] font-bold text-white">
          Записаться на показ
        </span>
      </div>

      {/* Футер */}
      <div className="flex items-center justify-between border-t border-[#16202c]/10 px-[4%] py-[2.5%] text-[4px] text-[#4a5a6a]">
        <span className="text-[4.5px] text-[#16202c]">© 2026 Aurora Realty</span>
        <span>Новостройки · вторичка · ипотека</span>
      </div>
    </div>
  );
}

/* ───────────────────────── Реестр и вход ───────────────────────── */

const SCENES: Record<string, ComponentType> = {
  "nova-coffee": NovaScene,
  "siberia-legal": LegalScene,
  "fitpulse-gym": GymScene,
  "aurora-realty": RealtyScene,
};

/** У каждой миниатюры своя фаза лупа — карточки не махают синхронно */
const LOOPS: Record<string, { dur: string; delay: string }> = {
  "nova-coffee": { dur: "11s", delay: "0s" },
  "siberia-legal": { dur: "13s", delay: "-4.5s" },
  "fitpulse-gym": { dur: "10s", delay: "-3s" },
  "aurora-realty": { dur: "12s", delay: "-7s" },
};

export function hasMiniature(id: string) {
  return id in SCENES;
}

export default function ProjectMiniature({ id, accentIndex }: { id: string; accentIndex: number }) {
  const Scene = SCENES[id];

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

  return (
    <div aria-hidden data-mini-scroll className="absolute inset-0 overflow-hidden">
      {/* Страница выше окна (~190%) — прокручивается ключом mini-scroll */}
      <div
        className="mini-scroll relative flex h-[190%] w-full flex-col"
        style={{ animationDuration: loop.dur, animationDelay: loop.delay }}
      >
        <Scene />
      </div>
    </div>
  );
}
