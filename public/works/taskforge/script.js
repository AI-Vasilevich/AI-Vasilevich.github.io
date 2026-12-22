/* ═══════════════════════════════════════════════════════════════
   TaskForge — сценарий живого демо (таск-менеджер)
   Никакой настоящей сети: drag&drop, быстрое добавление тасков,
   фильтры/поиск, чат, «коллега за кадром» (курсор Полины),
   автоперенос таска и индикатор онлайна — всё локально.
   Пользовательские строки (чат, новые таски) вставляются только
   через textContent/esc(); innerHTML — лишь на доверенных шаблонах.
   ═══════════════════════════════════════════════════════════════ */

"use strict";

/* ─────────────────── Утилиты ─────────────────── */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

const REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const esc = (s) =>
  s.replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[ch]);

const nowTime = () =>
  new Date().toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" });

/* ─────────────────── Константы демо ─────────────────── */
const TEAM = {
  a: { ini: "АК", name: "Аня", cls: "ava-a" },
  p: { ini: "ПГ", name: "Полина", cls: "ava-p" },
  m: { ini: "МД", name: "Максим", cls: "ava-m" },
  you: { ini: "ТЫ", name: "Ты", cls: "ava-you" },
};

const TAG_LABEL = { frontend: "Фронт", backend: "Бэк", design: "Дизайн", research: "Ресёрч" };
const TAG_KEYS = Object.keys(TAG_LABEL);

const COLS = [
  { key: "backlog", title: "Бэклог" },
  { key: "doing", title: "В работе" },
  { key: "review", title: "Ревью" },
];
const COL_TITLE = Object.fromEntries(COLS.map((c) => [c.key, c.title]));
const COL_INDEX = Object.fromEntries(COLS.map((c, i) => [c.key, i]));

/* «Сегодня» — витринная константа кейса (дедлайны демо на 10.11) */
const TODAY = "10.11";

/* 8 тасков стартовой доски */
let tasks = [
  { id: "t1", col: "backlog", title: "Показать итоговый экран оплаты", tag: "design", who: "p", checks: 2, total: 4, mine: false, deadline: "" },
  { id: "t2", col: "backlog", title: "Очистка кэша корзины", tag: "backend", who: "m", checks: 0, total: 3, mine: false, deadline: "12.11" },
  { id: "t3", col: "backlog", title: "Юзабил-сессия с покупателями", tag: "research", who: "a", checks: 1, total: 2, mine: false, deadline: "14.11" },
  { id: "t4", col: "doing", title: "Оплата сплита — мобильная вёрстка", tag: "frontend", who: "you", checks: 3, total: 6, mine: true, deadline: TODAY },
  { id: "t5", col: "doing", title: "Карточка таска в оверлее", tag: "design", who: "p", checks: 2, total: 5, mine: false, deadline: "11.11" },
  { id: "t6", col: "doing", title: "Live-статусы без перезагрузки", tag: "frontend", who: "you", checks: 4, total: 7, mine: true, deadline: "12.11" },
  { id: "t7", col: "review", title: "Доска для релиза биллинга", tag: "frontend", who: "a", checks: 3, total: 3, mine: true, deadline: "" },
  { id: "t8", col: "review", title: "Тон нижнего меню", tag: "design", who: "a", checks: 2, total: 2, mine: false, deadline: TODAY },
];
let nextNum = 9;

/* ─────────────────── Состояние и фильтры ─────────────────── */
const state = { filter: "all", query: "" };

function matches(t) {
  if (state.filter === "mine" && !t.mine) return false;
  if (state.filter === "today" && t.deadline !== TODAY) return false;
  const q = state.query.trim().toLowerCase();
  return !q || t.title.toLowerCase().includes(q);
}

/* ─────────────────── Рендер доски ─────────────────── */
const board = $("#board");

function emptyMessage() {
  const q = state.query.trim();
  if (q) return `По «${q}» здесь пусто`;
  if (state.filter === "mine") return "Среди «моих» здесь пусто";
  if (state.filter === "today") return "На сегодня здесь пусто";
  return "Таск ещё не завезли";
}

function moveButtons(t, foot) {
  const row = document.createElement("span");
  row.className = "card-move";
  COLS.forEach((target, i) => {
    if (i === COL_INDEX[t.col]) return;
    const back = i < COL_INDEX[t.col];
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = back ? "←" : "→";
    b.title = `Переместить в «${target.title}»`;
    b.setAttribute("aria-label", `Переместить в «${target.title}»`);
    b.addEventListener("click", () => moveTask(t.id, target.key));
    row.append(b);
  });
  foot.append(row);
}

function cardNode(t) {
  const card = document.createElement("article");
  card.className = "card";
  card.dataset.id = t.id;
  card.draggable = true;

  const title = document.createElement("h3");
  title.className = "card-title";
  title.textContent = t.title;
  card.append(title);

  const meta = document.createElement("div");
  meta.className = "card-meta";
  meta.innerHTML = `<span class="tag tag-${t.tag}">${TAG_LABEL[t.tag]}</span>`;
  if (t.deadline) {
    const dl = document.createElement("span");
    dl.className = "card-deadline" + (t.deadline === TODAY ? " is-today" : "");
    dl.textContent = t.deadline === TODAY ? "сегодня" : `до ${t.deadline}`;
    meta.append(dl);
  }
  card.append(meta);

  const foot = document.createElement("div");
  foot.className = "card-foot";

  const pct = t.total ? Math.round((t.checks / t.total) * 100) : 0;
  const done = t.total > 0 && t.checks >= t.total;
  const bar = document.createElement("span");
  bar.className = "checks";
  bar.innerHTML =
    `<span class="checks-bar${done ? " is-done" : ""}"><i style="width:${pct}%"></i></span>` +
    `${t.checks}/${t.total}`;
  foot.append(bar);

  moveButtons(t, foot);

  const who = TEAM[t.who];
  foot.insertAdjacentHTML(
    "beforeend",
    `<span class="card-ava ${who.cls}" title="${esc(who.name)}">${who.ini}</span>`,
  );
  card.append(foot);
  return card;
}

function renderAll({ swapFor = null } = {}) {
  COLS.forEach((c) => {
    const list = $(`.col-list[data-list="${c.key}"]`, board);
    list.textContent = "";
    const inCol = tasks.filter((t) => t.col === c.key);
    const shown = inCol.filter(matches);
    if (!shown.length) {
      const empty = document.createElement("div");
      empty.className = "card-empty";
      empty.textContent = emptyMessage();
      list.append(empty);
    } else {
      shown.forEach((t) => {
        const node = cardNode(t);
        if (t.id === swapFor) node.classList.add("is-swap");
        list.append(node);
      });
    }
    const count = $(`#count-${c.key}`);
    if (count) count.textContent = String(inCol.length);
  });
}

function renderSkeleton() {
  COLS.forEach((c) => {
    const list = $(`.col-list[data-list="${c.key}"]`, board);
    list.textContent = "";
    for (let i = 0; i < 3; i++) {
      const sk = document.createElement("div");
      sk.className = "skeleton";
      list.append(sk);
    }
  });
}

/* ─────────────────── Тосты и лента ─────────────────── */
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

function addFeed(whoKey, actionHtml) {
  const feed = $("#feed");
  const data = TEAM[whoKey];
  const el = document.createElement("article");
  el.className = "feed-item born";
  el.innerHTML =
    `<span class="feed-ava ${data.cls}">${data.ini}</span>` +
    `<p><b>${esc(data.name)}</b> ${actionHtml}</p>` +
    `<time class="mono">сейчас</time>`;
  feed.prepend(el);
  while (feed.children.length > 7) feed.lastElementChild.remove();
}

function addBubble(whoKey, text, self) {
  const chat = $("#chat");
  const data = TEAM[whoKey];
  const el = document.createElement("article");
  el.className = "bubble born" + (self ? " bubble-self" : "");
  el.innerHTML =
    `<span class="bubble-ava ${data.cls}">${data.ini}</span>` +
    `<div><p class="bubble-head"><b>${esc(data.name)}</b> · ` +
    `<time class="mono">${nowTime()}</time></p></div>`;
  const p = document.createElement("p");
  p.className = "bubble-text";
  p.textContent = text;
  el.querySelector("div").append(p);
  chat.append(el);
  chat.scrollTop = chat.scrollHeight;
}

/* ─────────────────── Перемещение тасков ─────────────────── */
function moveTask(id, toCol, { who = "you" } = {}) {
  const t = tasks.find((x) => x.id === id);
  if (!t || t.col === toCol) return;
  t.col = toCol;
  renderAll({ swapFor: id });
  if (who === "you") {
    addFeed("you", `переместил(а) <i>«${esc(t.title)}»</i> → ${COL_TITLE[toCol]}`);
    toast(`«${t.title}» → ${COL_TITLE[toCol]}`);
  } else {
    const data = TEAM[who];
    addFeed(who, `двигала <i>«${esc(t.title)}»</i> → ${COL_TITLE[toCol]}`);
    toast(`${data.name} двигала «${t.title}» → ${COL_TITLE[toCol]}`);
  }
}

function addTask(title, colKey, { tag, deadline = "" } = {}) {
  const n = nextNum++;
  const t = {
    id: `u${n}`,
    col: COL_TITLE[colKey] ? colKey : "backlog",
    title,
    tag: tag && TAG_LABEL[tag] ? tag : TAG_KEYS[n % TAG_KEYS.length],
    who: "you",
    checks: 0,
    total: 3,
    mine: true,
    deadline,
  };
  tasks.push(t);
  renderAll();
  const node = $(`.card[data-id="${t.id}"]`, board);
  if (node) node.classList.add("born");
  addFeed("you", `добавил(а) таск <i>«${esc(title)}»</i>`);
  toast(`Таск «${title}» добавлен`);
}

/* ─────────────────── Drag & drop + кнопки ─────────────────── */
function bindDnd() {
  board.addEventListener("dragstart", (e) => {
    const card = e.target.closest(".card");
    if (!card) return;
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", card.dataset.id);
    requestAnimationFrame(() => card.classList.add("is-dragging"));
  });

  board.addEventListener("dragend", () => {
    $$(".card.is-dragging", board).forEach((el) => el.classList.remove("is-dragging"));
    $$(".col.is-over", board).forEach((el) => el.classList.remove("is-over"));
  });

  $$(".col", board).forEach((col) => {
    col.addEventListener("dragover", (e) => {
      e.preventDefault();
      e.dataTransfer.dropEffect = "move";
      col.classList.add("is-over");
    });
    col.addEventListener("dragleave", (e) => {
      if (!col.contains(e.relatedTarget)) col.classList.remove("is-over");
    });
    col.addEventListener("drop", (e) => {
      e.preventDefault();
      col.classList.remove("is-over");
      const id = e.dataTransfer.getData("text/plain");
      if (id) moveTask(id, col.dataset.colKey);
    });
  });
}

/* ─────────────────── Модалка новой задачи ─────────────────── */
/* Раньше форма .mini-add рисовалась прямо в узком футере колонки: кнопка
   «Создать» наследовала width:100% от .col-add button и схлопывала input
   до невидимой полоски. Теперь добавление — полноценная модалка. */
const taskModal = $("#taskModal");
const taskForm = $("#taskForm");
const taskTitleInput = $("#taskTitleInput");
const taskTitleError = $("#taskTitleError");
const taskColSelect = $("#taskColSelect");
const taskTagSelect = $("#taskTagSelect");
const taskDeadlineInput = $("#taskDeadlineInput");
const taskDeadlineError = $("#taskDeadlineError");
const DEADLINE_RE = /^\d{2}\.\d{2}$/;
let lastTaskTrigger = null;

function setTaskError(input, errorEl, on) {
  input.classList.toggle("is-error", on);
  input.setAttribute("aria-invalid", String(on));
  errorEl.hidden = !on;
}

function openTaskModal(trigger, colKey) {
  lastTaskTrigger = trigger || null;
  taskForm.reset();
  taskColSelect.value = COL_TITLE[colKey] ? colKey : "backlog";
  taskTagSelect.value = TAG_KEYS[nextNum % TAG_KEYS.length];
  taskDeadlineInput.value = "";
  setTaskError(taskTitleInput, taskTitleError, false);
  setTaskError(taskDeadlineInput, taskDeadlineError, false);

  taskModal.classList.add("is-open");
  taskModal.setAttribute("aria-hidden", "false");
  document.documentElement.classList.add("task-modal-open");
  setTimeout(() => taskTitleInput.focus({ preventScroll: true }), 40);
}

function closeTaskModal() {
  if (!taskModal.classList.contains("is-open")) return;
  taskModal.classList.remove("is-open");
  taskModal.setAttribute("aria-hidden", "true");
  document.documentElement.classList.remove("task-modal-open");
  if (lastTaskTrigger && lastTaskTrigger.isConnected) {
    lastTaskTrigger.focus({ preventScroll: true });
  }
  lastTaskTrigger = null;
}

function bindAddForms() {
  $$(".col-add button[data-add]").forEach((btn) => {
    btn.addEventListener("click", () => openTaskModal(btn, btn.dataset.add));
  });
  $("#newTaskBtn").addEventListener("click", (e) => openTaskModal(e.currentTarget, "backlog"));
  $$("[data-close-task]").forEach((el) => el.addEventListener("click", closeTaskModal));

  taskTitleInput.addEventListener("input", () => {
    if (taskTitleInput.value.trim()) setTaskError(taskTitleInput, taskTitleError, false);
  });
  taskDeadlineInput.addEventListener("input", () => {
    let d = taskDeadlineInput.value.replace(/\D/g, "").slice(0, 4);
    if (d.length >= 3) d = `${d.slice(0, 2)}.${d.slice(2)}`;
    taskDeadlineInput.value = d;
    setTaskError(taskDeadlineInput, taskDeadlineError, false);
  });

  taskForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = taskTitleInput.value.trim();
    const deadline = taskDeadlineInput.value.trim();
    const badTitle = !title;
    const badDeadline = Boolean(deadline) && !DEADLINE_RE.test(deadline);
    setTaskError(taskTitleInput, taskTitleError, badTitle);
    setTaskError(taskDeadlineInput, taskDeadlineError, badDeadline);
    if (badTitle) {
      taskTitleInput.focus();
      return;
    }
    if (badDeadline) {
      taskDeadlineInput.focus();
      return;
    }
    const colKey = COL_TITLE[taskColSelect.value] ? taskColSelect.value : "backlog";
    const tag = TAG_LABEL[taskTagSelect.value] ? taskTagSelect.value : undefined;
    closeTaskModal();
    addTask(title, colKey, { tag, deadline });
  });

  document.addEventListener("keydown", (e) => {
    if (!taskModal.classList.contains("is-open")) return;
    if (e.key === "Escape") {
      e.preventDefault();
      closeTaskModal();
      return;
    }
    if (e.key === "Tab") {
      const focusable = $$(
        "button, input, select, textarea, a[href]",
        $(".task-modal-card", taskModal)
      ).filter((el) => !el.disabled && !el.closest("[hidden]"));
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
}

/* ─────────────────── Фильтры и поиск ─────────────────── */
function bindFilters() {
  const chips = $$("#filterChips .chip");
  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      state.filter = chip.dataset.filter;
      chips.forEach((c) => {
        const on = c === chip;
        c.classList.toggle("is-active", on);
        c.setAttribute("aria-pressed", String(on));
      });
      renderAll();
    });
  });

  const search = $("#searchInput");
  search.addEventListener("input", () => {
    state.query = search.value;
    renderAll();
  });
  search.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      search.value = "";
      state.query = "";
      renderAll();
      search.blur();
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "/") return;
    if (taskModal.classList.contains("is-open")) return;
    const tag = document.activeElement ? document.activeElement.tagName : "";
    if (tag !== "INPUT" && tag !== "TEXTAREA") {
      e.preventDefault();
      search.focus();
    }
  });
}

/* ─────────────────── Чат ─────────────────── */
function bindChat() {
  const form = $("#chatForm");
  const input = $("#chatInput");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    addBubble("you", text, true);
    addFeed("you", "написал(а) в обсуждении");
    input.value = "";
    toast("Сообщение отправлено");
  });
}

/* ─────────────────── Полина за кадром ─────────────────── */
const ghost = $("#ghost");

function flyGhostTo(el) {
  const r = el.getBoundingClientRect();
  ghost.style.transform = `translate(${r.left + 14}px, ${r.top - 8}px) rotate(-8deg)`;
}

function ghostFlash(el, holdMs = 2600) {
  flyGhostTo(el);
  ghost.classList.add("on");
  setTimeout(() => el.classList.add("is-pointed"), 1100);
  setTimeout(() => el.classList.remove("is-pointed"), 1100 + holdMs);
  setTimeout(() => ghost.classList.remove("on"), 1100 + holdMs + 400);
}

/* курсор Полины — указывает на случайный видимый таск раз в ~8с */
function bindGhostLoop() {
  if (REDUCED) return;
  let last = "";
  const step = () => {
    const cards = $$(".card", board);
    if (cards.length) {
      const pool = cards.filter((c) => c.dataset.id !== last);
      const pick = pool.length ? pool[Math.floor(Math.random() * pool.length)] : cards[0];
      last = pick.dataset.id;
      ghostFlash(pick);
    }
    setTimeout(step, 7000 + Math.random() * 5000);
  };
  setTimeout(step, 4500);
}

/* Полина печатает → реплика в чат + лента, раз в ~26с */
const POLINA_LINES = [
  "Гляньте итоговый экран оплаты — сделаю до вечера.",
  "Сплит-вёрстку оставила в работе, дедлайн сегодня.",
  "Артём предлагает перенести онбординг в следующий спринт.",
  "Завтра один созвон на 20 минут вместо двух.",
  "«Тон нижнего меню» забрала себе — правит Аня.",
];

function bindPolinaChat() {
  const typing = $("#typing");
  let i = 0;
  const step = () => {
    typing.classList.add("on");
    setTimeout(() => {
      typing.classList.remove("on");
      addBubble("p", POLINA_LINES[i++ % POLINA_LINES.length], false);
      addFeed("p", "написала в обсуждении");
    }, 2400);
    setTimeout(step, 24000 + Math.random() * 9000);
  };
  setTimeout(step, 12000);
}

/* real-time вау: Полина сама перетаскивает таск из бэклога, раз в ~24с */
function bindAutoMove() {
  const step = () => {
    const inBacklog = tasks.filter((t) => t.col === "backlog" && matches(t));
    if (inBacklog.length) {
      const t = inBacklog[Math.floor(Math.random() * inBacklog.length)];
      const node = $(`.card[data-id="${t.id}"]`, board);
      if (node && !REDUCED) {
        ghostFlash(node, 1400);
        setTimeout(() => {
          moveTask(t.id, "doing", { who: "p" });
          ghost.classList.remove("on");
        }, 1500);
      } else {
        setTimeout(() => moveTask(t.id, "doing", { who: "p" }), 600);
      }
    }
    setTimeout(step, 22000 + Math.random() * 8000);
  };
  setTimeout(step, 16000);
}

/* live-бейдж: 2 ↔ 3 в сети, раз в ~15с */
function bindLiveLoop() {
  const el = $("#liveCount");
  let online = 2;
  setInterval(() => {
    online = online === 2 ? 3 : 2;
    el.textContent = `${online} в сети`;
    if (online === 3) toast("Артём С. зашёл — доска обновится у него тоже");
  }, 15000);
}

/* ─────────────────── Старт ─────────────────── */
bindDnd();
bindAddForms();
bindFilters();
bindChat();
renderSkeleton();

setTimeout(() => {
  renderAll();
  bindGhostLoop();
  bindPolinaChat();
  bindAutoMove();
  bindLiveLoop();
}, 700);

console.log(
  "%c TaskForge ",
  "background:linear-gradient(135deg,#5d7bff,#3d57d6);color:#fff;padding:2px 8px;border-radius:4px;font-weight:700",
  "Витринное демо: 8 тасков, чат и «коллега за кадром» — сценарии, а не настоящая сеть. Пользовательские строки проходят через textContent.",
);
