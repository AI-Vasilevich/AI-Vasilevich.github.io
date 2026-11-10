/* ═══════════════════════════════════════════════════════════════
   StockEye — сценарий живого демо (дашборд аналитики склада)
   Всё локально: периоды с перерисовкой SVG-графика (stroke-dashoffset),
   count-up сводок, live-поток заказов каждые ~6с, hover-подсказки
   и экспорт «в Excel» с прогрессом. Анимации — только transform/
   opacity/stroke-dashoffset; reduced-motion — мгновенные значения.
   ═══════════════════════════════════════════════════════════════ */

"use strict";

/* ─────────────────── Утилиты ─────────────────── */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

const REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const fmt = (n) => n.toLocaleString("ru-RU");

const nowTime = () =>
  new Date().toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" });

/* ─────────────────── Данные демо ─────────────────── */
const PERIODS = {
  day: {
    range: "сегодня · по часам 09:00–21:00",
    points: [
      ["09:00", 142], ["10:00", 168], ["11:00", 155], ["12:00", 190],
      ["13:00", 240], ["14:00", 210], ["15:00", 265], ["16:00", 305],
      ["17:00", 288], ["18:00", 342], ["19:00", 318], ["20:00", 396],
    ],
    kpi: { sales: 2847320, orders: 143, check: 19911, stock: 18540 },
    deltas: {
      sales: { text: "+12,4%", up: true },
      orders: { text: "+8", up: true },
      check: { text: "−3,1%", up: false },
    },
  },
  week: {
    range: "Пн–Вс · текущая неделя",
    points: [
      ["Пн", 1890], ["Вт", 1543], ["Ср", 2010], ["Чт", 1876],
      ["Пт", 2240], ["Сб", 3120], ["Вс", 2847],
    ],
    kpi: { sales: 15526400, orders: 812, check: 19122, stock: 18540 },
    deltas: {
      sales: { text: "+9,7%", up: true },
      orders: { text: "+41", up: true },
      check: { text: "+2,2%", up: true },
    },
  },
  month: {
    range: "октябрь · по дням 1–30",
    points: [
      ["01", 742], ["04", 918], ["07", 864], ["10", 1042], ["13", 986],
      ["16", 1180], ["19", 1094], ["22", 1268], ["25", 1310], ["28", 1424], ["30", 1512],
    ],
    kpi: { sales: 58940000, orders: 3406, check: 17303, stock: 18540 },
    deltas: {
      sales: { text: "+18,2%", up: true },
      orders: { text: "+289", up: true },
      check: { text: "+4,8%", up: true },
    },
  },
};

const PRODUCTS = [
  ["Вода «Горная» 0,5 л", 22],
  ["Чипсы «Кукурузные» 150 г", 310],
  ["Кофе зерновой 1 кг", 1890],
  ["Печенье «Овсяное» 400 г", 96],
  ["Сок «Яблоко» 1 л", 118],
  ["Салфетки 100 шт", 45],
  ["Гречка 900 г", 87],
  ["Молоко 2,5% 1 л", 79],
];

const LIVE_ROWS_MAX = 6;

/* ─────────────────── Состояние ─────────────────── */
const state = {
  period: "week",
  totals: { day: 2847320, week: 15526400, month: 58940000 },
  orderCounts: { day: 143, week: 812, month: 3406 },
  nextOrderId: 4821,
};

const board = {
  svg: $("#chartSvg"),
  tip: $("#chartTip"),
};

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

/* ─────────────────── KPI с count-up ─────────────────── */
function setKpiText(id, text) {
  const el = $(`#kpi-${id}`);
  if (el) el.textContent = text;
}

function countUp(el, from, to, suffix = "") {
  if (REDUCED || from === to) {
    el.textContent = fmt(to) + suffix;
    return;
  }
  const t0 = performance.now();
  const dur = 600;
  const step = (t) => {
    const k = Math.min(1, (t - t0) / dur);
    const eased = 1 - Math.pow(1 - k, 3);
    el.textContent = fmt(Math.round(from + (to - from) * eased)) + suffix;
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function renderKpi({ animate = false } = {}) {
  const P = PERIODS[state.period];
  const pairs = [
    ["sales", P.kpi.sales, " ₽"],
    ["orders", state.orderCounts[state.period], ""],
    ["check", P.kpi.check, " ₽"],
    ["stock", P.kpi.stock, " шт."],
  ];
  pairs.forEach(([key, target, suffix]) => {
    const el = $(`#kpi-${key}`);
    if (!el) return;
    const from = animate && key !== "stock" ? Math.round(target * 0.965) : target;
    countUp(el, from, target, suffix);
  });

  /* дельты: у остатка — постоянный warn, у остальных — по периоду */
  [
    ["sales", P.deltas.sales],
    ["orders", P.deltas.orders],
    ["check", P.deltas.check],
  ].forEach(([key, d]) => {
    const el = $(`#delta-${key}`);
    if (!el) return;
    el.classList.toggle("up", d.up);
    el.classList.toggle("down", !d.up);
    $(".arr", el).textContent = d.up ? "↑" : "↓";
    $(".mono", el).textContent = d.text;
  });
}

/* ─────────────────── SVG-график ─────────────────── */
const W = 600;
const H = 220;
const PAD = { l: 10, r: 30, t: 18, b: 26 };

function chartScales(points) {
  const vals = points.map((p) => p[1]);
  const max = Math.max(...vals) * 1.12;
  const x = (i) => PAD.l + (i * (W - PAD.l - PAD.r)) / (points.length - 1);
  const y = (v) => H - PAD.b - (v / max) * (H - PAD.t - PAD.b);
  return { x, y, vals };
}

function buildChart() {
  const P = PERIODS[state.period];
  const { x, y, vals } = chartScales(P.points);
  const svg = board.svg;
  svg.textContent = "";

  const NS = "http://www.w3.org/2000/svg";
  const mk = (tag, attrs = {}) => {
    const el = document.createElementNS(NS, tag);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, String(v)));
    return el;
  };

  /* дефсы: градиент площади */
  const defs = mk("defs");
  const grad = mk("linearGradient", { id: "seArea", x1: 0, y1: 0, x2: 0, y2: 1 });
  grad.append(
    mk("stop", { offset: "0%", "stop-color": "rgba(45,212,191,0.30)" }),
    mk("stop", { offset: "100%", "stop-color": "rgba(45,212,191,0)" }),
  );
  defs.append(grad);
  svg.append(defs);

  /* сетка 3 линии + подписи max */
  const grid = mk("g", { class: "chart-grid" });
  for (let i = 0; i < 3; i++) {
    const gy = PAD.t + (i * (H - PAD.t - PAD.b)) / 2;
    grid.append(mk("line", { x1: PAD.l, y1: gy, x2: W - PAD.r, y2: gy }));
  }
  svg.append(grid);

  /* площадь */
  const lineD = vals.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  const area = mk("path", {
    class: "chart-area",
    d: `${lineD} L${x(vals.length - 1).toFixed(1)},${H - PAD.b} L${x(0).toFixed(1)},${H - PAD.b} Z`,
    fill: "url(#seArea)",
  });
  svg.append(area);

  /* линия: рисуется через dashoffset */
  const line = mk("path", {
    class: "chart-line is-drawing",
    d: lineD,
    pathLength: 100,
    "stroke-dasharray": 100,
    "stroke-dashoffset": 100,
  });
  svg.append(line);

  /* точки */
  const dots = vals.map((v, i) => {
    const c = mk("circle", {
      class: "chart-dot",
      cx: x(i).toFixed(1),
      cy: y(v).toFixed(1),
      r: i === vals.length - 1 ? 4 : 2.8,
    });
    if (i === vals.length - 1) c.classList.add("chart-dot-now");
    return c;
  });
  dots.forEach((c) => svg.append(c));

  /* ось X: первый/средний/последний лейблы */
  const labels = P.points;
  const axisIdx = [0, Math.floor((labels.length - 1) / 2), labels.length - 1];
  axisIdx.forEach((i) => {
    const t = mk("text", {
      class: "chart-axis",
      x: x(i).toFixed(1),
      y: H - 8,
      "text-anchor": i === 0 ? "start" : i === labels.length - 1 ? "end" : "middle",
    });
    t.textContent = labels[i][0];
    svg.append(t);
  });

  /* анимация отрисовки */
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      line.style.strokeDashoffset = "0";
      area.classList.add("on");
      dots.forEach((c) => c.classList.add("on"));
    });
  });

  $("#chartRange").textContent = `${P.range} · ${fmt(state.totals[state.period])} ₽`;

  /* hover-подсказка по ближайшей точке */
  svg.onmousemove = (e) => {
    const rect = svg.getBoundingClientRect();
    const relX = ((e.clientX - rect.left) / rect.width) * W;
    let best = 0;
    for (let i = 1; i < vals.length; i++) {
      if (Math.abs(x(i) - relX) < Math.abs(x(best) - relX)) best = i;
    }
    const [label, value] = P.points[best];
    $("#tipVal").textContent = `${fmt(value * 1000)} ₽`;
    $("#tipLabel").textContent = label;
    board.tip.hidden = false;
    const px = (x(best) / W) * rect.width;
    const py = (y(value) / H) * rect.height;
    board.tip.style.left = `${Math.min(Math.max(px - 40, 4), rect.width - 110)}px`;
    board.tip.style.top = `${Math.max(py - 52, 4)}px`;
    dots.forEach((c, i) => c.classList.toggle("chart-hover", i === best && c.classList.contains("chart-dot") && !c.classList.contains("chart-dot-now")));
  };
  svg.onmouseleave = () => {
    board.tip.hidden = true;
    dots.forEach((c) => c.classList.remove("chart-hover"));
  };
}

function switchPeriod(key) {
  if (state.period === key) return;
  state.period = key;
  $$("#segPeriods .seg-btn").forEach((b) => {
    const on = b.dataset.period === key;
    b.classList.toggle("is-active", on);
    b.setAttribute("aria-pressed", String(on));
  });
  renderKpi({ animate: true });
  buildChart();
}

function bindPeriods() {
  $$("#segPeriods .seg-btn").forEach((b) => {
    b.addEventListener("click", () => switchPeriod(b.dataset.period));
  });
}

/* ─────────────────── Live-лента заказов ─────────────────── */
function feedRow(order, { born = false } = {}) {
  const row = document.createElement("article");
  row.className = "feed-row" + (born ? " born" : "");
  const ico = document.createElement("span");
  ico.className = "feed-ico";
  ico.textContent = `#${order.id}`;
  const name = document.createElement("span");
  name.className = "feed-name";
  name.textContent = `${order.product} × ${order.qty}`;
  const sum = document.createElement("span");
  sum.className = "feed-sum";
  sum.textContent = `${fmt(order.amount)} ₽`;
  const time = document.createElement("time");
  time.className = "mono";
  time.textContent = born ? "только что" : order.time;
  row.append(ico, name, sum, time);
  return row;
}

function pushOrder({ silent = false } = {}) {
  const [product, unit] = PRODUCTS[Math.floor(Math.random() * PRODUCTS.length)];
  const qty = 5 + Math.floor(Math.random() * 60);
  const amount = unit * qty;
  const order = { id: state.nextOrderId++, product, qty, amount, time: nowTime() };
  const list = $("#feedList");
  list.prepend(feedRow(order, { born: !silent }));
  while (list.children.length > LIVE_ROWS_MAX) list.lastElementChild.remove();

  state.totals[state.period] += amount;
  state.orderCounts[state.period] += 1;
  renderKpi({ animate: !silent });
  if (!silent) {
    toast(`Заказ #${order.id} · ${fmt(amount)} ₽ — сводки обновились`);
  }
}

function bindLiveLoop() {
  /* первые строки — предыстория, дальше поток */
  for (let i = 0; i < 4; i++) pushOrder({ silent: true });
  const step = () => {
    pushOrder();
    setTimeout(step, 5000 + Math.random() * 5000);
  };
  setTimeout(step, 6000);
}

/* ─────────────────── Экспорт ─────────────────── */
function bindExport() {
  const btn = $("#exportBtn");
  const label = $("#exportLabel");
  const bar = $("#exportBar");
  let busy = false;

  btn.addEventListener("click", () => {
    if (busy) return;
    busy = true;
    btn.disabled = true;
    label.textContent = "Собираю отчёт…";
    bar.hidden = false;
    let progress = 0;
    const timer = setInterval(() => {
      progress = Math.min(100, progress + 5 + Math.random() * 12);
      bar.style.width = `${progress}%`;
      if (progress >= 100) {
        clearInterval(timer);
        label.textContent = "Экспорт в Excel";
        bar.hidden = true;
        bar.style.width = "0%";
        btn.disabled = false;
        busy = false;
        toast(`Excel готов: ${fmt(2381)} строка · отчёт ${PERIODS[state.period].range.split(" ·")[0]}`);
      }
    }, 90);
  });
}

/* ─────────────────── Часы и категории ─────────────────── */
function bindClock() {
  const el = $("#clock");
  const tick = () => { el.textContent = nowTime(); };
  tick();
  setInterval(tick, 30000);
}

function animateCategories() {
  requestAnimationFrame(() => {
    $$("#catList .cat-bar i").forEach((bar) => {
      bar.style.width = `${bar.dataset.w}%`;
    });
  });
}

/* ─────────────────── Старт ─────────────────── */
bindPeriods();
bindExport();
bindClock();
renderKpi();
buildChart();
animateCategories();
bindLiveLoop();

console.log(
  "%c StockEye ",
  "background:linear-gradient(135deg,#2dd4bf,#0e9488);color:#06201c;padding:2px 8px;border-radius:4px;font-weight:700",
  "Витринное демо: заказы генерируются локально каждые ~6с, «экспорт» не трогает сеть. Это витрина дашборда, не настоящий склад.",
);
