/* ═══════════════════════════════════════════════════════════════
   SalesPulse — сценарий живого демо (штаб рассылок)
   Без чата: сегменты включаются кликом, «Запустить кампанию»
   гонит отправку — прогресс-бар и счётчики тикают в реальном
   времени, на 80% появляется A/B-вердикт (вариант B · +12%
   открытий), в конце — «Повторить кампанию». Всё локально.
   Анимации — только transform/opacity, цифры — textContent.
   ═══════════════════════════════════════════════════════════════ */

"use strict";

/* ─────────────────── Утилиты ─────────────────── */
const $ = (sel) => document.querySelector(sel);

const REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");

/* ─────────────────── Данные ─────────────────── */
const SEGMENTS = [
  { id: "sleeping", name: "Спящие", desc: "не покупали 60+ дней", count: 3200 },
  { id: "vip", name: "VIP", desc: "5+ заказов, чек выше среднего", count: 1850 },
  { id: "winter", name: "Сезонные", desc: "покупали прошлой зимой", count: 2700 },
  { id: "tech", name: "Новинки · техника", desc: "смотрели электронику", count: 4650 },
];

/* доли воронки: доставка 97,9%, открытие 74%, заказ 6,1% от доставки */
const RATE_DELIVERED = 0.979;
const RATE_OPENED = 0.74;
const RATE_ORDERED = 0.061;

/* A/B: доля открытий варианта A — так, чтобы B дал ровно +12% */
const SHARE_A = 0.4717;

const RUN_MS = 9000;
const VERDICT_AT = 0.8;

/* ─────────────────── Элементы ─────────────────── */
const segList = $("#segList");
const segTotal = $("#segTotal");
const audLine = $("#audLine");
const audMark = $("#audMark");
const statA = $("#statA");
const statB = $("#statB");
const varA = $("#varA");
const varB = $("#varB");
const launchBtn = $("#launchBtn");
const logLine = $("#logLine");
const fill = $("#progressFill");
const progressLabel = $("#progressLabel");
const sentCounter = $("#sentCounter");
const deliveredCounter = $("#deliveredCounter");
const openedCounter = $("#openedCounter");
const orderedCounter = $("#orderedCounter");
const verdictBox = $("#verdictBox");
const verdictPct = $("#verdictPct");
const campaignCount = $("#campaignCount");
const toasts = $("#toasts");

const selected = new Set(["sleeping", "winter"]);
let busy = false;
let campaigns = 14;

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

/* ─────────────────── Сегменты ─────────────────── */
function selectedTotal() {
  return SEGMENTS.filter((s) => selected.has(s.id)).reduce((acc, s) => acc + s.count, 0);
}

function renderSegments() {
  segList.innerHTML = "";
  SEGMENTS.forEach((s) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "seg" + (selected.has(s.id) ? " is-on" : "");
    card.innerHTML = `
      <div class="seg-top">
        <span class="seg-name">${s.name}</span>
        <span class="seg-count">${fmt(s.count)}</span>
      </div>
      <span class="seg-desc">${s.desc}</span>`;
    card.addEventListener("click", () => {
      if (busy) return;
      if (selected.has(s.id)) selected.delete(s.id);
      else selected.add(s.id);
      card.classList.toggle("is-on", selected.has(s.id));
      renderAudience();
    });
    segList.append(card);
  });
}

function renderAudience() {
  const total = selectedTotal();
  const names = SEGMENTS.filter((s) => selected.has(s.id)).map((s) => s.name);
  audLine.textContent = names.length ? names.join(" + ") + ` · ${fmt(total)} клиентов` : "выберите сегменты слева";
  audMark.textContent = `аудитория: ${names.length ? fmt(total) : "—"}`;
  launchBtn.disabled = busy || !names.length;
}

/* ─────────────────── Сброс статистики ─────────────────── */
function resetStats() {
  fill.style.transform = "scaleX(0)";
  progressLabel.textContent = "0%";
  sentCounter.textContent = "0";
  deliveredCounter.textContent = "0";
  openedCounter.textContent = "0";
  orderedCounter.textContent = "0";
  statA.textContent = "открытий: —";
  statB.textContent = "открытий: —";
  verdictBox.hidden = true;
  varA.classList.remove("is-winner", "is-loser");
  varB.classList.remove("is-winner", "is-loser");
}

/* ─────────────────── A/B-статистика ─────────────────── */
let abState = { half: 0, openedA: 0, openedB: 0 };

function updateAB(opened) {
  abState.openedA = Math.round(opened * SHARE_A);
  abState.openedB = opened - abState.openedA;
  const pctA = abState.half ? Math.round((abState.openedA / abState.half) * 100) : 0;
  const pctB = abState.half ? Math.round((abState.openedB / abState.half) * 100) : 0;
  statA.textContent = `открытий: ${fmt(abState.openedA)} · ${pctA}%`;
  statB.textContent = `открытий: ${fmt(abState.openedB)} · ${pctB}%`;
}

function showVerdict() {
  const rateA = abState.half ? abState.openedA / abState.half : 0;
  const rateB = abState.half ? abState.openedB / abState.half : 0;
  const pct = rateA ? Math.round((rateB / rateA) * 100 - 100) : 12;
  verdictPct.textContent = `+${pct}%`;
  verdictBox.hidden = false;
  varB.classList.add("is-winner");
  varA.classList.add("is-loser");
  toast(`A/B-вердикт: вариант B · +${pct}% открытий`);
}

/* ─────────────────── Запуск кампании ─────────────────── */
async function runCampaign() {
  if (busy) return;
  const total = selectedTotal();
  if (!total) return;

  busy = true;
  launchBtn.disabled = true;
  resetStats();
  abState = { half: Math.round(total / 2), openedA: 0, openedB: 0 };

  logLine.innerHTML = `<b>очередь Celery</b> · 120 сообщ/мин · ретраи: 0`;
  toast("Кампания запущена");

  const t0 = performance.now();
  let verdictShown = false;

  function frame(now) {
    const p = Math.min(1, (now - t0) / RUN_MS);
    const sent = Math.round(total * p);
    const delivered = Math.round(sent * RATE_DELIVERED);
    const opened = Math.round(delivered * RATE_OPENED);
    const ordered = Math.round(delivered * RATE_ORDERED);

    sentCounter.textContent = fmt(sent);
    deliveredCounter.textContent = fmt(delivered);
    openedCounter.textContent = fmt(opened);
    orderedCounter.textContent = fmt(ordered);

    fill.style.transform = `scaleX(${p})`;
    progressLabel.textContent = `${Math.round(p * 100)}%`;

    logLine.innerHTML = `<b>очередь Celery</b> · 120 сообщ/мин · ретраи: ${Math.round(sent * 0.021)}`;
    updateAB(opened);

    if (p >= VERDICT_AT && !verdictShown) {
      verdictShown = true;
      showVerdict();
    }

    if (p < 1) {
      requestAnimationFrame(frame);
    } else {
      finishCampaign(total);
    }
  }

  requestAnimationFrame(frame);
}

function finishCampaign(total) {
  campaigns++;
  campaignCount.textContent = campaigns;
  logLine.innerHTML = `<b>кампания завершена</b> · ${fmt(total)} отправлено · вердикт записан в Redis`;
  toast(`Кампания завершена · ${fmt(total)} отправлено`);

  busy = false;
  launchBtn.textContent = "Повторить кампанию";
  launchBtn.disabled = false;
}

/* ─────────────────── Старт ─────────────────── */
renderSegments();
renderAudience();

launchBtn.addEventListener("click", runCampaign);

console.log(
  "%c SalesPulse ",
  "background:linear-gradient(135deg,#ffa25e,#ff8c42,#e06a1e);color:#16110b;padding:2px 8px;border-radius:4px;font-weight:700",
  "Витринное демо: сегменты включаются кликом, «Запустить кампанию» — прогресс и счётчики тикают 9 с, на 80% A/B-вердикт (вариант B · +12%), в конце «Повторить». Локально, без сети.",
);
