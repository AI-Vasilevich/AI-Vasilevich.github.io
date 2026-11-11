/* ═══════════════════════════════════════════════════════════════
   BeautyDesk — сценарий живого демо (бот-запись для салона)
   Реально кликабельный wizard: услуга → мастер → день → слот →
   карточка «Запись № 218» → событие САМО летит в календарь мастеров.
   Плюс авто-демо: бот сам прожимает сценарий; любой клик мышью
   возвращает ручное управление. Всё локально, без сети.
   Анимации — только transform/opacity.
   ═══════════════════════════════════════════════════════════════ */

"use strict";

/* ─────────────────── Утилиты ─────────────────── */
const $ = (sel, root = document) => root.querySelector(sel);

const REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

/* ─────────────────── Данные салона ─────────────────── */
const SERVICES = [
  { label: "✂️ Стрижка + укладка", short: "Стрижка", sub: "1 800 ₽ · 1,5 ч" },
  { label: "🎨 Окрашивание", short: "Окрашивание", sub: "4 500 ₽ · 2,5 ч" },
  { label: "💅 Маникюр", short: "Маникюр", sub: "2 200 ₽ · 1 ч" },
  { label: "🌸 Уход SPA", short: "Уход SPA", sub: "2 800 ₽ · 1,5 ч" },
];

const MASTERS = [
  { name: "Анна", role: "топ-стилист" },
  { name: "Мария", role: "стилист" },
  { name: "Ольга", role: "колорист" },
];

const DAYS = [
  { chat: "сегодня, 11 ноября", tab: "Сегодня · 11.11" },
  { chat: "завтра, 12 ноября", tab: "Завтра · 12.11" },
  { chat: "пятницу, 13 ноября", tab: "Пт · 13.11" },
];

const SLOTS = ["10:00", "11:30", "13:00", "14:30", "16:00", "17:30"];

/* предзаполненное расписание: busy[день][мастер] — занятые слоты */
const BUSY = [
  [new Set([0, 3]), new Set([2]), new Set([4])],
  [new Set([1]), new Set([3, 5]), new Set()],
  [new Set(), new Set([0]), new Set([2, 5])],
];

const PRE_LABELS = ["Окрашивание", "Стрижка", "Маникюр", "Уход SPA"];

/* наши записи: OURS[день][мастер] = Map(слот → { short, num }) */
const OURS = [
  [new Map(), new Map(), new Map()],
  [new Map(), new Map(), new Map()],
  [new Map(), new Map(), new Map()],
];

let nextNum = 218;
let todayCount = 6;

/* ─────────────────── Элементы ─────────────────── */
const chat = $("#chat");
const todayEl = $("#todayCount");
const autoBtn = $("#autoBtn");
const dayTabs = $("#dayTabs");
const calGrid = $("#calGrid");
const freeMark = $("#freeMark");
const toasts = $("#toasts");
const flyLayer = $("#flyLayer");

let activeDay = 0;
let currentKb = null;
let auto = false;
let lastCard = null;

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
  el.innerHTML = html + `<span class="meta">9:41 ✓</span>`;
  chat.append(el);
  scrollChat();
  return el;
}

function userSay(text) {
  const el = document.createElement("div");
  el.className = "msg msg-user";
  el.innerHTML = `${text}<span class="meta">9:41 ✓✓</span>`;
  chat.append(el);
  scrollChat();
}

/* инлайн-клавиатура: items = [{ label, sub, value }] */
function showKb(cols, items, onPick) {
  removeKb();
  const kb = document.createElement("div");
  kb.className = `tg-kb cols-${cols}`;
  items.forEach((it) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "tg-kb-btn";
    btn.dataset.value = String(it.value);
    btn.innerHTML = it.label + (it.sub ? `<small>${it.sub}</small>` : "");
    btn.addEventListener("click", () => {
      if (auto && !suppressStop) stopAuto(); /* ручной клик — стоп авто-демо */
      btn.classList.add("is-tapped");
      setTimeout(() => btn.classList.remove("is-tapped"), 500);
      onPick(it.value, btn);
    });
    kb.append(btn);
  });
  chat.append(kb);
  currentKb = kb;
  scrollChat();
}

function removeKb() {
  if (currentKb) {
    currentKb.remove();
    currentKb = null;
  }
}

/* ─────────────────── Слоты ─────────────────── */
function freeSlots(day, master) {
  const taken = (i) => BUSY[day][master].has(i) || OURS[day][master].has(i);
  return SLOTS.map((_, i) => i).filter((i) => !taken(i)).slice(0, 4);
}

/* ─────────────────── Шаги wizard ─────────────────── */
function stepService() {
  botSay(`Здравствуйте! Это бот студии <b>«Локон»</b> 💐<br>Запишу к мастеру за минуту — выберите услугу:`);
  showKb(2, SERVICES.map((s, i) => ({ label: s.label, sub: s.sub, value: i })), (i, btn) => {
    pickService(i, btn);
  });
}

function pickService(i, btn) {
  state.service = i;
  userSay(SERVICES[i].label);
  removeKb();
  wait(REDUCED ? 50 : 550).then(() => {
    botSay(`«${SERVICES[i].short}» — отлично. К какому мастеру?`);
    showKb(2, MASTERS.map((m, j) => ({ label: m.name, sub: m.role, value: j })), (j, b) => {
      pickMaster(j, b);
    });
  });
  void btn;
}

function pickMaster(j, btn) {
  state.master = j;
  userSay(`${MASTERS[j].name} · ${MASTERS[j].role}`);
  removeKb();
  wait(REDUCED ? 50 : 550).then(() => {
    botSay(`Принято, ${MASTERS[j].name} свободна. На какой день?`);
    showKb(3, DAYS.map((d, k) => ({ label: d.tab, value: k })), (k, b) => {
      pickDay(k, b);
    });
  });
  void btn;
}

function pickDay(k, btn) {
  state.day = k;
  userSay(DAYS[k].chat);
  removeKb();
  wait(REDUCED ? 50 : 550).then(() => {
    const offered = freeSlots(state.day, state.master);
    if (!offered.length) {
      botSay(`У ${MASTERS[state.master].name} на ${DAYS[k].chat} всё занято 😔 Выберите другой день:`);
      showKb(3, DAYS.map((d, kk) => ({ label: d.tab, value: kk })), (kk, b) => pickDay(kk, b));
      return;
    }
    botSay(`Свободные слоты ${MASTERS[state.master].name}:`);
    showKb(2, offered.map((s) => ({ label: SLOTS[s], value: s })), (s, b) => {
      pickSlot(s, b);
    });
  });
  void btn;
}

function pickSlot(s, btn) {
  state.slot = s;
  userSay(SLOTS[s]);
  removeKb();
  wait(REDUCED ? 50 : 650).then(confirmBooking);
}

const state = { service: null, master: null, day: null, slot: null };

/* ─────────────────── Подтверждение ─────────────────── */
function confirmBooking() {
  const num = nextNum++;
  const svc = SERVICES[state.service];
  const mst = MASTERS[state.master];
  const day = DAYS[state.day];

  const card = document.createElement("div");
  card.className = "card-booking";
  card.innerHTML = `
    <header>✓ Запись № ${num}</header>
    <div class="rows">
      <div class="row"><span>услуга</span><b>${svc.label} · ${svc.sub}</b></div>
      <div class="row"><span>мастер</span><b>${mst.name} · ${mst.role}</b></div>
      <div class="row"><span>когда</span><b>${day.chat}, ${SLOTS[state.slot]}</b></div>
    </div>
    <div class="card-sync">✓ событие создано в Google Calendar</div>`;
  chat.append(card);
  lastCard = card;
  scrollChat();

  /* регистрируем запись в расписании — календарь рендерит её сам */
  OURS[state.day][state.master].set(state.slot, { short: svc.short, num });

  /* событие летит в календарь */
  setActiveDay(state.day);
  renderCalendar(activeDay);
  updateFreeMark();
  flyToCell(state.day, state.master, state.slot, svc.short, num);

  todayCount++;
  todayEl.textContent = todayCount;

  toast(`Запись № ${num} → ${day.tab}, ${SLOTS[state.slot]} · ${mst.name}`);

  wait(REDUCED ? 80 : 900).then(() => {
    botSay(`Готово, ждём вас ${day.chat} к ${SLOTS[state.slot]} 💐<br>Напомню за 2 часа до визита. Перенести или отменить — тоже сюда.`);
    showKb(1, [{ label: "Записать ещё", value: 0 }], () => {
      userSay("Записать ещё");
      removeKb();
      Object.assign(state, { service: null, master: null, day: null, slot: null });
      wait(REDUCED ? 50 : 550).then(() => {
        botSay("С удовольствием! Выбираем услугу:");
        showKb(2, SERVICES.map((s, i) => ({ label: s.label, sub: s.sub, value: i })), (i, btn) => pickService(i, btn));
      });
    });
  });
}

/* ─────────────────── Календарь ─────────────────── */
function cellId(d, m, s) {
  return `cell-${d}-${m}-${s}`;
}

function setActiveDay(d) {
  activeDay = d;
  dayTabs.querySelectorAll("button").forEach((b) => {
    b.classList.toggle("is-active", Number(b.dataset.day) === d);
  });
}

function renderCalendar(d) {
  calGrid.innerHTML = "";

  const corner = document.createElement("div");
  corner.className = "hcell";
  corner.textContent = "время";
  calGrid.append(corner);

  MASTERS.forEach((m) => {
    const h = document.createElement("div");
    h.className = "hcell";
    h.innerHTML = `<i>${m.name[0]}</i>${m.name}`;
    calGrid.append(h);
  });

  SLOTS.forEach((t, s) => {
    const tc = document.createElement("div");
    tc.className = "tcell" + (s === SLOTS.length - 1 ? " row-last" : "");
    tc.textContent = t;
    calGrid.append(tc);

    MASTERS.forEach((_, m) => {
      const cell = document.createElement("div");
      cell.className = "cell" + (s === SLOTS.length - 1 ? " row-last" : "");
      cell.id = cellId(d, m, s);

      const ours = OURS[d][m].get(s);
      if (ours) {
        cell.innerHTML = `<div class="chip is-ours"><b>${ours.short}</b><span>№ ${ours.num}</span></div>`;
      } else if (BUSY[d][m].has(s)) {
        const label = PRE_LABELS[(d + m + s) % PRE_LABELS.length];
        cell.innerHTML = `<div class="chip is-busy"><b>${label}</b><span>занято</span></div>`;
      }
      calGrid.append(cell);
    });
  });
}

function updateFreeMark() {
  let busy = 0;
  MASTERS.forEach((_, m) => {
    SLOTS.forEach((_, s) => {
      if (BUSY[activeDay][m].has(s) || OURS[activeDay][m].has(s)) busy++;
    });
  });
  freeMark.textContent = `свободных окон: ${18 - busy}`;
}

/* ─────────────────── Полёт записи в календарь ─────────────────── */
function flyToCell(d, m, s, short, num) {
  const cell = document.getElementById(cellId(d, m, s));
  if (!cell) return;

  /* чип уже отрендерен из OURS — на него и летим */
  let chip = cell.querySelector(".chip");
  if (!chip) {
    chip = document.createElement("div");
    chip.className = "chip is-ours";
    chip.innerHTML = `<b>${short}</b><span>№ ${num}</span>`;
    cell.append(chip);
  }

  if (REDUCED || !lastCard) {
    /* без полёта — чип уже на месте */
    return;
  }

  const dst = chip.getBoundingClientRect();
  const src = lastCard.getBoundingClientRect();

  const fly = document.createElement("div");
  fly.className = "fly-chip";
  fly.textContent = `${short} · № ${num}`;
  fly.style.width = `${dst.width}px`;
  fly.style.height = `${dst.height}px`;
  fly.style.left = `${dst.left}px`;
  fly.style.top = `${dst.top}px`;
  const dx = src.left + src.width / 2 - (dst.left + dst.width / 2);
  const dy = src.top + 14 - dst.top;
  fly.style.transform = `translate(${dx}px, ${dy}px) scale(0.6)`;
  fly.style.opacity = "0.4";
  flyLayer.append(fly);

  chip.style.visibility = "hidden";

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      fly.style.transform = "translate(0, 0) scale(1)";
      fly.style.opacity = "1";
    });
  });

  setTimeout(() => {
    fly.remove();
    chip.style.visibility = "";
    chip.style.animation = "none";
  }, 780);
}

/* ─────────────────── Авто-демо ─────────────────── */
let suppressStop = false;

function pressKbButton(value) {
  const btn = currentKb?.querySelector(`.tg-kb-btn[data-value="${value}"]`);
  if (!btn) return false;
  suppressStop = true;
  btn.click();
  suppressStop = false;
  return true;
}

async function runAuto() {
  auto = true;
  autoBtn.classList.add("is-running");
  autoBtn.textContent = "Стоп ·";

  /* прожимает wizard сам: услуга → мастер → день → слот,
     после подтверждения — стоп */
  while (auto) {
    await wait(700);
    if (!auto || !currentKb) continue;

    if (state.service === null) {
      pressKbButton(1); /* Окрашивание — «хит» студии */
    } else if (state.master === null) {
      pressKbButton(0);
    } else if (state.day === null) {
      pressKbButton(0);
    } else if (state.slot === null) {
      pressKbButton(freeSlots(state.day, state.master)[0]);
    } else {
      stopAuto();
      toast("Авто-демо завершено — сценарий записи пройден");
      break;
    }
  }
}

function stopAuto() {
  auto = false;
  autoBtn.classList.remove("is-running");
  autoBtn.textContent = "Авто-демо";
}

autoBtn.addEventListener("click", () => {
  if (auto) {
    stopAuto();
  } else {
    runAuto();
  }
});

/* ─────────────────── Табы дней ─────────────────── */
dayTabs.querySelectorAll("button").forEach((b) => {
  b.addEventListener("click", () => {
    setActiveDay(Number(b.dataset.day));
    renderCalendar(activeDay);
    updateFreeMark();
  });
});

/* ─────────────────── Старт ─────────────────── */
renderCalendar(activeDay);
updateFreeMark();
stepService();

console.log(
  "%c BeautyDesk ",
  "background:linear-gradient(135deg,#e08a94,#d4737f,#c05f6d);color:#fff;padding:2px 8px;border-radius:4px;font-weight:700",
  "Витринное демо: wizard записи инлайн-кнопками (услуга → мастер → день → слот), карточка «Запись № N», событие летит в календарь мастеров. Авто-демо и ручной режим — локально, без сети.",
);
