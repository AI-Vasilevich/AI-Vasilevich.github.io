/* ═══════════════════════════════════════════════════════════════
   DataHarvest — сценарий живого демо (радар мониторинга цен)
   Всё локально: краулер по очереди обходит шесть источников,
   лампа ячейки «работает», статус-строка показывает прокси,
   в таблице цен вспыхивают дельты (flash-down / flash-up).
   Кнопка «Собрать сейчас» + автопетля каждые 20 с.
   Анимации — только transform/opacity/background-flash.
   ═══════════════════════════════════════════════════════════════ */

"use strict";

/* ─────────────────── Утилиты ─────────────────── */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

const REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

/* ─────────────────── Данные демо ─────────────────── */
/* Источники обхода: у каждого — прокси, итог и правки в таблице
   (price — новая мин. цена конкурента, pos — наша позиция, dir —
   down = нам выгодно (лайм) / up = конкурент поднял или наша
   позиция ухудшилась). changes: null — «без правок». */
const SOURCES = [
  { url: "technopark.ru", proxy: 7, ok: "✓ 214 цен", changes: { price: "51 290 ₽", pos: null, dir: "down" } },
  { url: "gizmo.ru", proxy: 3, ok: "✓ 198 цен", changes: { price: "25 190 ₽", pos: "#2 из 7", dir: "up" } },
  { url: "cenatocka.ru", proxy: 11, ok: "✓ 231 цена", changes: { price: "7 590 ₽", pos: "#3 из 7", dir: "down" } },
  { url: "electrum.shop", proxy: 5, captcha: true, ok: "✓ капча решена · 187 цен", changes: { price: "18 590 ₽", pos: "#3 из 7", dir: "up" } },
  { url: "megabuy.net", proxy: 2, ok: "✓ 205 цен", changes: { price: "5 190 ₽", pos: null, dir: "down" } },
  { url: "skillmart.io", proxy: 9, ok: "✓ 177 цен", changes: null },
];

const CRAWL_MS = 1000;
const CAPTCHA_MS = 1600;
const RUN_PERIOD_MS = 20_000;

let cycle = 47;
let busy = false;

/* ─────────────────── Тосты ─────────────────── */
function toast(text) {
  const box = $("#toasts");
  const el = document.createElement("div");
  el.className = "toast";
  el.append(document.createElement("i"), document.createTextNode(text));
  box.append(el);
  while (box.children.length > 3) box.firstElementChild.remove();
  setTimeout(() => {
    el.classList.add("out");
    setTimeout(() => el.remove(), 400);
  }, 3800);
}

/* ─────────────────── Элементы ─────────────────── */
const srcCells = $$("#radar .src");
const crawlStatus = $("#crawlStatus");
const harvestBtn = $("#harvestBtn");
const cycleLabel = $("#cycleLabel");
const updatedMark = $("#updatedMark");

const rowOf = (idx) => $(`#priceTable tbody tr[data-src="${idx}"]`);

/* ─────────────────── Вспышки дельт ─────────────────── */
function flashCell(td, dir) {
  if (REDUCED) return;
  const cls = dir === "down" ? "flash-down" : "flash-up";
  td.classList.remove("flash-down", "flash-up");
  /* reflow, чтобы анимация перезапустилась при повторном прогоне */
  void td.offsetWidth;
  td.classList.add(cls);
  setTimeout(() => td.classList.remove(cls), 1500);
}

function applyChanges(idx, changes) {
  const row = rowOf(idx);
  if (!row || !changes) return false;
  const priceTd = $("[data-price]", row);
  const posTd = $("[data-pos]", row);
  let touched = false;
  if (changes.price && priceTd.textContent !== changes.price) {
    priceTd.textContent = changes.price;
    flashCell(priceTd, changes.dir);
    touched = true;
  }
  if (changes.pos && posTd.textContent !== changes.pos) {
    posTd.textContent = changes.pos;
    flashCell(posTd, changes.dir);
    touched = true;
  }
  return touched;
}

/* ─────────────────── Цикл обхода ─────────────────── */
async function runCycle() {
  if (busy) return;
  busy = true;
  harvestBtn.disabled = true;

  srcCells.forEach((c) => c.classList.remove("is-crawling", "is-done", "is-warn"));

  for (let i = 0; i < SOURCES.length; i++) {
    const s = SOURCES[i];
    const cell = srcCells[i];

    cell.classList.remove("is-done", "is-warn");
    cell.classList.add("is-crawling");
    crawlStatus.innerHTML = `обход <b>${s.url}</b> · прокси #${s.proxy}` + (s.captcha ? " · <b>капча Cloudflare…</b>" : "…");
    if (s.captcha) {
      cell.classList.add("is-warn");
      crawlStatus.classList.add("warn");
    }

    await wait(s.captcha ? CAPTCHA_MS : CRAWL_MS);

    cell.classList.remove("is-crawling", "is-warn");
    cell.classList.add("is-done");
    crawlStatus.classList.remove("warn");
    const statusEl = $("[data-status]", cell);
    statusEl.textContent = s.ok;
    statusEl.classList.add("ok");
    const touched = applyChanges(i, s.changes);
    if (touched) updatedMark.textContent = "обновлено сейчас";
  }

  cycle++;
  cycleLabel.textContent = `цикл #${cycle}`;
  crawlStatus.innerHTML = `<b>цикл завершён</b> · 6 источников · 0 блокировок`;
  toast("Цикл завершён · 6 источников · 0 блокировок");

  busy = false;
  harvestBtn.disabled = false;
}

/* ─────────────────── Автопетля ─────────────────── */
let nextRunAt = Date.now() + RUN_PERIOD_MS;

setInterval(() => {
  if (busy) return;
  if (Date.now() >= nextRunAt) {
    nextRunAt = Date.now() + RUN_PERIOD_MS;
    runCycle();
  }
}, 1000);

/* ─────────────────── Старт ─────────────────── */
harvestBtn.addEventListener("click", () => {
  nextRunAt = Date.now() + RUN_PERIOD_MS;
  runCycle();
});

console.log(
  "%c DataHarvest ",
  "background:linear-gradient(135deg,#c8f542,#a5d62e);color:#101408;padding:2px 8px;border-radius:4px;font-weight:700",
  "Витринное демо: обход 6 источников с ротацией прокси, капча решается, дельты вспыхивают в таблице. Автопетля 20 с — локально, без сети.",
);
