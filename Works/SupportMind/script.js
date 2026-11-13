/* ═══════════════════════════════════════════════════════════════
   SupportMind — сценарий живого демо (RAG-поддержка)
   Вопрос-чипс → бот «ищет в базе знаний» (статьи вспыхивают с
   рангами top-1/top-2) → ответ со сносками-источниками и шкалой
   уверенности. Уверенность ниже 60% → бот зовёт менеджера:
   тикет физически летит в очередь эскалаций. Авто-демо проходит
   все 4 вопроса (третий — эскалация). Всё локально, без сети.
   Анимации — только transform/opacity (+ scaleX шкалы).
   ═══════════════════════════════════════════════════════════════ */

"use strict";

/* ─────────────────── Утилиты ─────────────────── */
const $ = (sel) => document.querySelector(sel);

const REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

/* ─────────────────── Данные ─────────────────── */
const ARTICLES = [
  { id: "ст. 12", title: "ЗоЗПП · возврат надлежащего качества", tags: "возврат · 14 дней · чек" },
  { id: "ст. 14", title: "ЗоЗПП · возмещение убытков", tags: "убытки · компенсация" },
  { id: "ст. 18", title: "ЗоЗПП · технически сложные товары", tags: "гарантия · ремонт · замена" },
  { id: "FAQ-3", title: "Статусы и сроки доставки", tags: "заказ · трек · курьер" },
  { id: "FAQ-7", title: "Гарантийный ремонт электроники", tags: "гарантия · сервис · 12 мес" },
  { id: "FAQ-9", title: "Возврат средств: сроки и способы", tags: "деньги · карта · 3 дня" },
];

/* третий вопрос — спорный: уверенность 34% → эскалация менеджеру */
const QUESTIONS = [
  {
    q: "Можно ли вернуть товар после 14 дней?",
    hits: ["ст. 12", "ст. 14", "FAQ-9"],
    conf: 92,
    subj: "",
    a: "Да, но с оговорками: надлежащего качества — только до 14 дней (ст. 12). После — если это брак: принимаем и возвращаем деньги или меняем (ст. 14). Средства приходят на карту за 3 рабочих дня.",
  },
  {
    q: "Где мой заказ № 4812?",
    hits: ["FAQ-3"],
    conf: 87,
    subj: "",
    a: "Заказ № 4812 в пути: передан курьеру вчера в 18:40, статус «доставляется», ожидание сегодня до 19:00. Трек-номер пришлю отдельным сообщением.",
  },
  {
    q: "Верните деньги за брак и компенсируйте доставку!",
    hits: [],
    conf: 34,
    subj: "брак + компенсация доставки — Игорь С.",
    a: "Ситуация спорная: нужны фото брака и чек, а компенсацию доставки менеджер согласовывает вручную.",
  },
  {
    q: "Как работает гарантия на электронику?",
    hits: ["ст. 18", "FAQ-7"],
    conf: 95,
    subj: "",
    a: "На технику гарантия 12 месяцев: бесплатный ремонт или замена (ст. 18). Диагностика в сервисе — до 5 дней, на время ремонта выдаём подменный товар.",
  },
];

const CONF_THRESHOLD = 60;

/* ─────────────────── Элементы ─────────────────── */
const chat = $("#chat");
const chipRow = $("#chipRow");
const kbList = $("#kbList");
const kbMark = $("#kbMark");
const queueList = $("#queueList");
const ticketCount = $("#ticketCount");
const autoBtn = $("#autoBtn");
const toasts = $("#toasts");
const flyLayer = $("#flyLayer");

let busy = false;
let auto = false;
let suppressStop = false;
let nextTicket = 100;
let ticketsToday = 3;
let madeTickets = 0;

const tickets = [
  { id: "E-099", subj: "спор о сроках доставки — Мария К.", meta: "создан сегодня · 09:12", prio: "в работе", fresh: false },
];

/* ─────────────────── Тосты ─────────────────── */
function toast(text) {
  const el = document.createElement("div");
  el.className = "toast";
  el.append(document.createElement("i"), document.createTextNode(text));
  toasts.append(el);
  while (toasts.children.length > 3) toasts.firstElementChild.remove();
  setTimeout(() => {
    el.classList.add("out");
    setTimeout(() => el.remove(), 400);
  }, 3800);
}

/* ─────────────────── Чат ─────────────────── */
function scrollChat() {
  chat.scrollTop = chat.scrollHeight;
}

function botSay(html) {
  const el = document.createElement("div");
  el.className = "msg msg-bot";
  el.innerHTML = html + `<span class="meta">13:20 ✓</span>`;
  chat.append(el);
  scrollChat();
  return el;
}

function userSay(text) {
  const el = document.createElement("div");
  el.className = "msg msg-user";
  el.innerHTML = `${text}<span class="meta">13:20 ✓✓</span>`;
  chat.append(el);
  scrollChat();
}

function showTyping(text) {
  const el = document.createElement("div");
  el.className = "msg-typing";
  el.innerHTML = `<span class="typing-dots"><i></i><i></i><i></i></span>${text}`;
  chat.append(el);
  scrollChat();
  return el;
}

/* ─────────────────── База знаний ─────────────────── */
const kbEls = new Map();

function renderKB() {
  kbList.innerHTML = "";
  ARTICLES.forEach((a) => {
    const el = document.createElement("div");
    el.className = "kb-item";
    el.innerHTML = `
      <div class="kb-top">
        <span class="kb-id">${a.id}</span>
        <b class="kb-title">${a.title}</b>
      </div>
      <p class="kb-tags mono">${a.tags}</p>`;
    kbList.append(el);
    kbEls.set(a.id, el);
  });
}

function clearHits() {
  kbEls.forEach((el) => {
    el.classList.remove("is-hit");
    el.querySelector(".kb-rank")?.remove();
  });
}

function highlight(id, rank) {
  const el = kbEls.get(id);
  if (!el) return;
  el.classList.add("is-hit");
  const badge = document.createElement("span");
  badge.className = "kb-rank";
  badge.textContent = `top-${rank}`;
  el.querySelector(".kb-top").append(badge);
}

/* ─────────────────── Ответы ─────────────────── */
function botAnswer(Q) {
  const el = document.createElement("div");
  el.className = "msg msg-bot";
  let inner = `<p>${Q.a}</p>`;

  if (Q.hits.length) {
    inner += `<div class="src-row">${Q.hits.map((h) => `<span class="src">${h}</span>`).join("")}</div>`;
  }

  const low = Q.conf < CONF_THRESHOLD;
  inner += `
    <div class="conf${low ? " is-low" : ""}">
      <span class="mono conf-label">уверенность: <b>${Q.conf}%</b></span>
      <div class="conf-track"><i class="conf-fill"></i></div>
    </div>`;
  if (low) {
    inner += `<span class="esc-badge"><i></i>низкая уверенность · эскалация</span>`;
  }

  el.innerHTML = inner + `<span class="meta">13:20 ✓</span>`;
  chat.append(el);
  scrollChat();

  /* шкала уверенности наполняется после появления */
  const fill = el.querySelector(".conf-fill");
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      fill.style.transform = `scaleX(${Q.conf / 100})`;
    });
  });
  return el;
}

/* ─────────────────── Очередь эскалаций ─────────────────── */
function renderQueue() {
  queueList.innerHTML = "";
  tickets.forEach((t) => {
    const el = document.createElement("div");
    el.className = "ticket" + (t.fresh ? " is-new" : "");
    el.innerHTML = `
      <div class="ticket-top">
        <span class="ticket-id">${t.id}</span>
        <span class="ticket-prio">${t.prio}</span>
      </div>
      <p class="ticket-subj">${t.subj}</p>
      <p class="ticket-meta mono">${t.meta}</p>`;
    queueList.append(el);
  });
}

/* тикет физически летит из чата в очередь (клон + transform) */
function flyTicket(fromEl, ticketEl, label) {
  if (REDUCED || !fromEl) {
    ticketEl.style.visibility = "";
    return;
  }
  const dst = ticketEl.getBoundingClientRect();
  const src = fromEl.getBoundingClientRect();

  const fly = document.createElement("div");
  fly.className = "fly-ticket";
  fly.textContent = label;
  fly.style.width = `${dst.width}px`;
  fly.style.height = `${dst.height}px`;
  fly.style.left = `${dst.left}px`;
  fly.style.top = `${dst.top}px`;
  const dx = src.left + src.width / 2 - (dst.left + dst.width / 2);
  const dy = src.top + 16 - dst.top;
  fly.style.transform = `translate(${dx}px, ${dy}px) scale(0.5)`;
  fly.style.opacity = "0.35";
  flyLayer.append(fly);

  ticketEl.style.visibility = "hidden";

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      fly.style.transform = "translate(0, 0) scale(1)";
      fly.style.opacity = "1";
    });
  });

  setTimeout(() => {
    fly.remove();
    ticketEl.style.visibility = "";
    ticketEl.style.animation = "none";
  }, 780);
}

async function escalate(Q, fromEl) {
  const id = `E-${nextTicket++}`;
  const time = `13:${String(20 + madeTickets).padStart(2, "0")}`;
  madeTickets++;

  tickets.unshift({
    id,
    subj: Q.subj,
    meta: `уверенность ${Q.conf}% · диалог передан · ${time}`,
    prio: "высокий",
    fresh: true,
  });
  renderQueue();

  const target = queueList.firstElementChild;
  flyTicket(fromEl, target, `${id} · эскалация`);

  ticketsToday++;
  ticketCount.textContent = ticketsToday;
  toast(`${id} → очередь менеджера · уверенность ${Q.conf}%`);
  await wait(REDUCED ? 60 : 800);
}

/* ─────────────────── Вопрос-сценарий ─────────────────── */
async function askQuestion(idx) {
  if (busy) return;
  busy = true;
  setChipsDisabled(true);

  const Q = QUESTIONS[idx];
  clearHits();
  kbMark.textContent = "совпадений: —";

  userSay(Q.q);
  const typing = showTyping("ищу в базе знаний…");

  await wait(REDUCED ? 60 : 450);
  for (let i = 0; i < Q.hits.length; i++) {
    await wait(REDUCED ? 40 : 320);
    highlight(Q.hits[i], i + 1);
  }
  kbMark.textContent = `совпадений: ${Q.hits.length}`;

  await wait(REDUCED ? 60 : 750);
  typing.remove();
  const ansEl = botAnswer(Q);

  await wait(REDUCED ? 60 : 950); /* шкала успевает наполниться */
  if (Q.escalate) {
    botSay("Уверенность ниже порога 60% — не буду угадывать. Зову человека: диалог и контекст переданы менеджеру.");
    await wait(REDUCED ? 60 : 750);
    await escalate(Q, ansEl);
  }

  busy = false;
  if (!auto) setChipsDisabled(false);
}

/* ─────────────────── Чипсы вопросов ─────────────────── */
function renderChips() {
  QUESTIONS.forEach((Q, i) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "chip-q";
    chip.textContent = Q.q;
    chip.dataset.idx = String(i);
    chip.addEventListener("click", () => {
      if (auto && !suppressStop) stopAuto();
      void askQuestion(i);
    });
    chipRow.append(chip);
  });
}

function setChipsDisabled(disabled) {
  chipRow.querySelectorAll(".chip-q").forEach((c) => {
    c.disabled = disabled;
  });
}

/* ─────────────────── Авто-демо ─────────────────── */
async function runAuto() {
  if (busy) return;
  auto = true;
  autoBtn.classList.add("is-running");
  autoBtn.textContent = "Стоп ·";

  for (let i = 0; i < QUESTIONS.length; i++) {
    if (!auto) return;
    await askQuestion(i);
    if (!auto) return;
    await wait(REDUCED ? 60 : 1100);
  }

  stopAuto();
  toast("Авто-демо завершено: 3 ответа RAG + 1 эскалация");
}

function stopAuto() {
  auto = false;
  autoBtn.classList.remove("is-running");
  autoBtn.textContent = "Авто-демо";
}

autoBtn.addEventListener("click", () => {
  if (auto) stopAuto();
  else void runAuto();
});

/* ─────────────────── Старт ─────────────────── */
renderKB();
renderQueue();
renderChips();

botSay("Здравствуйте! Я бот-поддержка «Технолавки». Отвечаю по базе знаний со сносками на источники — задайте вопрос кнопкой ниже 💡");

console.log(
  "%c SupportMind ",
  "background:linear-gradient(135deg,#6366f1,#a855f7,#ec4899);color:#fff;padding:2px 8px;border-radius:4px;font-weight:700",
  "Витринное демо: RAG-поиск по базе знаний (статьи вспыхивают с рангами), ответы со сносками и шкалой уверенности, эскалация тикетом в очередь менеджера. Авто-демо и ручной режим — локально, без сети.",
);
