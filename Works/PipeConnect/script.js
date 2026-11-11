/* ═══════════════════════════════════════════════════════════════
   PipeConnect — сценарий живого демо (шлюз CRM ↔ мессенджеры)
   Всё локально: сообщение клиента в WhatsApp → вебхук → сделка
   влетает в воронку amoCRM → переписка прикрепляется к карточке →
   ответ менеджера из CRM улетает в тот же чат. Пул демо-клиентов
   крутится по кругу; автопетля каждые 18 с + ручной прогон.
   Анимации — только transform/opacity.
   ═══════════════════════════════════════════════════════════════ */

"use strict";

/* ─────────────────── Утилиты ─────────────────── */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

const REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const esc = (s) =>
  s.replace(/[&<>"]/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[ch]);

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

/* ─────────────────── Данные демо ─────────────────── */
const CLIENTS = [
  {
    name: "Алина",
    phone: "+7 913 002-14-88",
    msg: "Здравствуйте! Нужны 3 ноутбука для офиса. Есть скидка на объём?",
    reply: "Добрый день! Да — 8% от трёх штук. Подобрать модели?",
    deal: "3 ноутбука · 214 500 ₽",
    sum: "214 500 ₽ · ноутбуки × 3",
  },
  {
    name: "Марк",
    phone: "+7 923 551-30-17",
    msg: "Добрый! Пропал интернет на ПК после грозы. Примете на диагностику?",
    reply: "Здравствуйте! Конечно, привозите — диагностика бесплатно.",
    deal: "диагностика ПК",
    sum: "2 500 ₽ · диагностика ПК",
  },
  {
    name: "Ольга",
    phone: "+7 908 774-52-03",
    msg: "Нужны 2 монитора 27″ для бухгалтерии. Что есть в наличии?",
    reply: "Есть 3 модели в наличии. Отправлю подборку с ценами?",
    deal: "мониторы 27″ × 2 · 38 900 ₽",
    sum: "38 900 ₽ · мониторы 27″ × 2",
  },
];

const RUN_PERIOD_MS = 18_000;
const MAX_NEW_CARDS = 3;

let clientIdx = 0;
let leadCount = 12;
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
const chatBox = $("#chatBox");
const msgBtn = $("#msgBtn");
const leadCountEl = $("#leadCount");
const colNew = $("#colNew");
const newCountEl = $("#newCount");
const dealPanel = $("#dealPanel");
const dealTitle = $("#dealTitle");
const syncFeed = $("#syncFeed");
const feedSync = $("#feedSync");
const feedReply = $("#feedReply");
const typing = $("#typing");
const syncMark = $("#syncMark");

/* ─────────────────── Чат ─────────────────── */
function addBubble(text, out) {
  const el = document.createElement("div");
  el.className = `bubble ${out ? "out" : "in"}${REDUCED ? "" : " born"}`;
  el.textContent = text;
  const ticks = document.createElement("i");
  ticks.className = `ticks ${out ? "out-t" : ""}`;
  ticks.textContent = out ? "✓✓ сейчас" : "сейчас";
  el.append(ticks);
  chatBox.append(el);
  chatBox.scrollTop = chatBox.scrollHeight;
  return el;
}

/* ─────────────────── Журнал синхронизации ─────────────────── */
function feedLine(html) {
  const el = document.createElement("p");
  el.className = `feed-line ok mono${REDUCED ? "" : " born"}`;
  el.innerHTML = `<i>✓</i> ${html}`;
  syncFeed.append(el);
  while (syncFeed.children.length > 4) syncFeed.firstElementChild.remove();
}

function resetFeed() {
  syncFeed.textContent = "";
  feedSync.hidden = true;
  feedReply.hidden = true;
}

/* ─────────────────── Прогон: сообщение → сделка → ответ ─────────────────── */
async function runScenario() {
  if (busy) return;
  busy = true;
  msgBtn.disabled = true;

  const c = CLIENTS[clientIdx % CLIENTS.length];
  clientIdx++;

  resetFeed();
  typing.hidden = true;

  /* 1. клиент пишет в WhatsApp */
  await wait(300);
  addBubble(c.msg, false);

  /* 2. вебхук ловит сообщение */
  await wait(700);
  feedLine("webhook: message.received");

  /* 3. сделка сама влетает в воронку */
  await wait(400);
  const card = document.createElement("article");
  card.className = `deal${REDUCED ? "" : " born"}`;
  card.innerHTML =
    `<span class="badge-auto">автолид</span>` +
    `<p class="deal-name">${esc(c.name)} <i class="mono">· WhatsApp</i></p>` +
    `<p class="deal-sum mono">${esc(c.sum)}</p>`;
  colNew.prepend(card);
  while (colNew.children.length > MAX_NEW_CARDS) colNew.lastElementChild.remove();
  newCountEl.textContent = String(colNew.children.length);
  leadCount++;
  leadCountEl.textContent = String(leadCount);
  feedLine("deal.created · 1,2 с");
  dealTitle.textContent = `Сделка: ${c.name} · ${c.deal}`;
  syncMark.textContent = "синхронизировано 09:4" + (1 + (leadCount % 8));

  /* 4. переписка прикрепляется к карточке */
  await wait(900);
  feedSync.hidden = false;
  if (!REDUCED) feedSync.classList.add("born");

  /* 5. менеджер печатает в CRM */
  await wait(1100);
  typing.hidden = false;

  /* 6. ответ улетает в тот же чат */
  await wait(1300);
  typing.hidden = true;
  addBubble(c.reply, true);
  feedReply.hidden = false;
  if (!REDUCED) feedReply.classList.add("born");
  feedLine("reply.sent → доставлено");

  /* 7. финал */
  await wait(600);
  toast(`Лид из WhatsApp → сделка · 1,2 с`);

  busy = false;
  msgBtn.disabled = false;
}

/* ─────────────────── Автопетля ─────────────────── */
let nextRunAt = Date.now() + RUN_PERIOD_MS;

setInterval(() => {
  if (busy) return;
  if (Date.now() >= nextRunAt) {
    nextRunAt = Date.now() + RUN_PERIOD_MS;
    runScenario();
  }
}, 1000);

/* ─────────────────── Старт ─────────────────── */
msgBtn.addEventListener("click", () => {
  nextRunAt = Date.now() + RUN_PERIOD_MS;
  runScenario();
});

console.log(
  "%c PipeConnect ",
  "background:linear-gradient(135deg,#a78bfa,#8b6cf0);color:#17122e;padding:2px 8px;border-radius:4px;font-weight:700",
  "Витринное демо: сообщение → вебхук → сделка в amoCRM → ответ из CRM в чат. Пул из 3 клиентов, автопетля 18 с — локально, без сети.",
);
