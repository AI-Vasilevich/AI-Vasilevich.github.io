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
              src="/works/siberia-legal/img/hero.jpg"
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
              img: "/works/siberia-legal/img/case-1.jpg",
              num: "Дело № А45-11842/2025",
              term: "9 месяцев",
              t: "Взыскание долга по строительному подряду",
              d: "Доказали факт выполненных работ через экспертизы и переписку.",
              a: "18,4 млн ₽",
              al: "взыскано с подрядчика",
              e: "+ 2,1 млн ₽ процентов",
            },
            {
              img: "/works/siberia-legal/img/case-2.jpg",
              num: "Корпоративный конфликт",
              term: "6 месяцев",
              t: "Выход учредителя без потери бизнеса",
              d: "Согласовали выход с выплатой рассрочкой, блокировка снята.",
              a: "4,7 млн ₽",
              al: "выплата за долю",
              e: "работа без остановки",
            },
            {
              img: "/works/siberia-legal/img/case-3.jpg",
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
                <img src={k.img} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover brightness-[0.85]" />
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
              src="/works/siberia-legal/img/office.jpg"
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

      {/* Команда: фото партнёра + монограммы */}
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

        <div className="mt-1.5 grid grid-cols-[1.35fr_1fr_1fr] gap-1.5">
          {/* Партнёр с фото */}
          <div className="flex overflow-hidden rounded-md border border-[#efe9db]/12 bg-[#15130f]">
            <img
              src="/works/siberia-legal/img/team-1.jpg"
              alt=""
              loading="lazy"
              decoding="async"
              className="h-[44px] w-[42%] shrink-0 object-cover object-top brightness-[0.88]"
            />
            <div className="min-w-0 flex-1 px-1.5 py-1">
              <p className="font-mono text-[2.5px] uppercase tracking-[0.2em] text-[#c9a35c]">управляющий партнёр</p>
              <p className="mt-[1px] font-display text-[5px] font-bold leading-[1.1] text-white">Сергей Минаков</p>
              <p className="mt-[1px] text-[3.5px] leading-[1.4] text-[#efe9db]/60">Арбитраж и корпоративные споры · к.ю.н.</p>
              <p className="mt-[3px] font-mono text-[3px] leading-[1.5] text-[#efe9db]/50">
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

/* ───────────────────────── Реестр и вход ───────────────────────── */

const SCENES: Record<string, ComponentType> = {
  "nova-coffee": NovaScene,
  "siberia-legal": LegalScene,
  "fitpulse-gym": GymScene,
};

/** У каждой миниатюры своя фаза лупа — карточки не махают синхронно */
const LOOPS: Record<string, { dur: string; delay: string }> = {
  "nova-coffee": { dur: "11s", delay: "0s" },
  "siberia-legal": { dur: "13s", delay: "-4.5s" },
  "fitpulse-gym": { dur: "10s", delay: "-3s" },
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
