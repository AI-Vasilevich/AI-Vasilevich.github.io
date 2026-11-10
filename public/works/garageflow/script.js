/* ═══════════════════════════════════════════════════════════════
   GarageFlow — сценарий живого демо (пульт отчётного пайплайна)
   Всё локально: этапы CRM → Pandas → Sheets → Telegram загораются
   последовательно, лог печатается по шагам, в конце в чат Telegram
   прилетает сводка. Прогон по кнопке + автопрогон каждые 14 с
   (демонстрация APScheduler). Анимации — только transform/opacity.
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
/* Шаги прогона: at — мс от старта, stage — индекс этапа.
   Лог-времена — «боевые» (09:00:xx), как в проде по расписанию. */
const STEPS = [
  { at: 200, stage: 0, cls: "", html: "amocrm: подключение · 3 воронки · токен <b>OK</b>" },
  { at: 1100, stage: 0, cls: "", html: "amocrm: выгружено <b>1 284 сделки</b> (4 филиала)" },
  { at: 1800, stage: 1, cls: "", html: "pandas: удалено <b>38 дублей</b> · таймзоны UTC+6/+3 выровнены" },
  { at: 2600, stage: 1, cls: "", html: "pandas: услуги нормализованы (142 → 37 SKU)" },
  { at: 3300, stage: 2, cls: "", html: "sheets: вкладка «Дашборд» · <b>1 246 строк</b> обновлено" },
  { at: 4400, stage: 3, cls: "", html: "telegram: формирую сводку…" },
  { at: 6100, stage: 3, cls: "ok", html: "✓ цикл завершён · сводка доставлена в <b>4 чата</b>" },
];

const RUN_PERIOD_MS = 14_000;

let runCounter = 1;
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
const stageBoxes = $$("#pipeline .stage");
const logBox = $("#logBox");
const logTimer = $("#logTimer");
const runBtn = $("#runBtn");
const tgMsg = $("#tgMsg");
const runCountEl = $("#runCount");
const countdownEl = $("#countdown");

/* ─────────────────── Лог ─────────────────── */
/* «боевое» время шага: 09:00:00 + at, чтобы лог выглядел как прод */
const fakeTime = (at) => {
  const d = new Date(9 * 3600_000 + Math.floor(at / 1000) * 1000);
  const mm = String(d.getMinutes()).padStart(2, "0");
  const ss = String(d.getSeconds()).padStart(2, "0");
  return `09:${mm}:${ss}`;
};

function addLog(at, html, cls) {
  const line = document.createElement("div");
  line.className = `log-line ${cls}${REDUCED ? "" : " born"}`;
  line.innerHTML = `<span class="t">[${fakeTime(at)}]</span><span class="m">${html}</span>`;
  logBox.append(line);
  logBox.scrollTop = logBox.scrollHeight;
}

const cursor = document.createElement("div");
cursor.innerHTML = '<span class="log-cursor" aria-hidden="true"></span>';

function resetLog() {
  logBox.textContent = "";
  logBox.append(cursor);
}

/* ─────────────────── Этапы ─────────────────── */
function setStage(idx, cls) {
  const box = stageBoxes[idx];
  box.classList.remove("is-running", "is-done");
  if (cls) box.classList.add(cls);
}

function resetStages() {
  stageBoxes.forEach((b) => b.classList.remove("is-running", "is-done"));
}

/* ─────────────────── Прогон пайплайна ─────────────────── */
async function runPipeline() {
  if (busy) return;
  busy = true;
  runBtn.disabled = true;

  resetStages();
  resetLog();
  tgMsg.hidden = true;
  tgMsg.classList.remove("arrive");
  logTimer.textContent = "…";

  const t0 = performance.now();

  let currentStage = -1;
  for (const step of STEPS) {
    const elapsed = performance.now() - t0;
    await wait(Math.max(0, step.at - elapsed));
    if (step.stage !== currentStage) {
      if (currentStage >= 0) setStage(currentStage, "is-done");
      currentStage = step.stage;
      setStage(currentStage, "is-running");
    }
    addLog(step.at, step.html, step.cls);
    if (step.stage === 3 && step.cls === "ok") {
      /* сводка прилетела в чат */
      tgMsg.hidden = false;
      if (!REDUCED) tgMsg.classList.add("arrive");
    }
  }
  setStage(3, "is-done");

  const secs = ((performance.now() - t0) / 1000).toFixed(1);
  logTimer.textContent = `${secs} с`;
  runCounter++;
  runCountEl.textContent = `прогонов сегодня: ${runCounter}`;
  toast(`Сводка доставлена · 4 филиала · ${secs} с`);

  busy = false;
  runBtn.disabled = false;
  scheduleNext();
}

/* ─────────────────── Автопрогон по расписанию ─────────────────── */
let nextRunAt = Date.now() + RUN_PERIOD_MS;

function scheduleNext() {
  nextRunAt = Date.now() + RUN_PERIOD_MS;
}

setInterval(() => {
  if (busy) {
    countdownEl.textContent = "идёт прогон";
    return;
  }
  const left = nextRunAt - Date.now();
  if (left <= 0) {
    runPipeline();
    return;
  }
  const s = Math.ceil(left / 1000);
  countdownEl.textContent = `00:${String(s).padStart(2, "0")}`;
}, 1000);

/* ─────────────────── Старт ─────────────────── */
runBtn.addEventListener("click", () => {
  scheduleNext();
  runPipeline();
});

/* первый лог — сразу видно, что пайплайн живой */
resetLog();
addLog(0, "amocrm: последний прогон завершён · сводка в 4 чатах", "ok");

console.log(
  "%c GarageFlow ",
  "background:linear-gradient(135deg,#f2b53d,#d99a1f);color:#16130a;padding:2px 8px;border-radius:4px;font-weight:700",
  "Витринное демо: пайплайн CRM → Pandas → Sheets → Telegram, прогон по кнопке и каждые 14 с — локально, без сети.",
);
