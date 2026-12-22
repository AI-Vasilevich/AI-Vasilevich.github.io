/* ═══════════════════════════════════════════════════════════════
   BookShelf — сценарий живого демо (каталог коллекционера)
   Всё локально: полки рендерятся из данных, подборки-фильтры,
   поиск по названию/автору, скан ISBN с проверкой чек-суммы
   ISBN-13 (в демо — «Граф Монте-Кристо»), кольцо цели года.
   Анимации — только transform/opacity/stroke-dashoffset.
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

/* ─────────────────── Данные демо ─────────────────── */
/* Полки показывают часть коллекции: весь каталог — 1 043 тома. */
const BOOKS = [
  // Читаю сейчас (24 всего, показываем 4)
  { title: "Мастер и Маргарита", author: "Булгаков", year: 1967, status: "reading", c1: "#7a2f2f", c2: "#47191b" },
  { title: "Остров сокровищ", author: "Стивенсон", year: 1883, status: "reading", c1: "#1f4459", c2: "#132b3a" },
  { title: "Сто лет одиночества", author: "Маркес", year: 1967, status: "reading", c1: "#4f5c2f", c2: "#2f3a1c" },
  { title: "Отцы и дети", author: "Тургенев", year: 1862, status: "reading", c1: "#3a352f", c2: "#241f1a" },
  // Прочитано (1 013 всего, последние 7)
  { title: "Преступление и наказание", author: "Достоевский", year: 1866, status: "read", c1: "#5c1f2f", c2: "#38121c" },
  { title: "Война и мир", author: "Толстой", year: 1869, status: "read", c1: "#22304f", c2: "#141c30" },
  { title: "Три товарища", author: "Ремарк", year: 1936, status: "read", c1: "#1f4a3d", c2: "#12312a" },
  { title: "Триумфальная арка", author: "Ремарк", year: 1945, status: "read", c1: "#8a4a2f", c2: "#572c1c" },
  { title: "Мартин Иден", author: "Лондон", year: 1909, status: "read", c1: "#2f3a5c", c2: "#1c2340" },
  { title: "Собачье сердце", author: "Булгаков", year: 1925, status: "read", c1: "#2f5c5c", c2: "#1c3838" },
  { title: "1984", author: "Оруэлл", year: 1949, status: "read", c1: "#5c2f4a", c2: "#3a1c30" },
  // Куплю (6 в списке)
  { title: "Улисс", author: "Джойс", year: 1922, status: "wish", c1: "#2f3a5c", c2: "#1c2340" },
  { title: "Шум и ярость", author: "Фолкнер", year: 1929, status: "wish", c1: "#8a4a2f", c2: "#572c1c" },
  { title: "Игра в бисер", author: "Гессе", year: 1943, status: "wish", c1: "#4f5c2f", c2: "#2f3a1c" },
  { title: "Зима тревоги нашей", author: "Стейнбек", year: 1961, status: "wish", c1: "#7a2f2f", c2: "#47191b" },
  { title: "Защита Лужина", author: "Набоков", year: 1930, status: "wish", c1: "#1f4a3d", c2: "#12312a" },
  { title: "Сага о Форсайтах", author: "Голсуорси", year: 1922, status: "wish", c1: "#2f5c5c", c2: "#1c3838" },
];

/* очередь книг, которые «досканируются» в демо */
const SCAN_POOL = [
  { title: "Граф Монте-Кристо", author: "Дюма", year: 1844, c1: "#7a2f2f", c2: "#47191b" },
  { title: "Фауст", author: "Гёте", year: 1808, c1: "#22304f", c2: "#141c30" },
  { title: "Дон Кихот", author: "Сервантес", year: 1605, c1: "#a8823c", c2: "#6d5426" },
  { title: "Илиада", author: "Гомер", year: 1760, c1: "#5c2f4a", c2: "#3a1c30" },
];
/* главный демо-ISBN: валидная чек-сумма ISBN-13 */
const DEMO_ISBN = "9785171136888";
let scanPoolIdx = 0;

const READ_SHOWN = 7;
const READ_TOTAL = 1013;

const state = { filter: "all", query: "" };
const catalogTitles = new Set(BOOKS.map((b) => b.title.toLowerCase()));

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

/* ─────────────────── Рендер полок ─────────────────── */
function bookNode(b) {
  const card = document.createElement("article");
  card.className = "book";
  card.dataset.search = `${b.title} ${b.author}`.toLowerCase();

  const badge =
    b.status === "reading"
      ? '<i class="badge">Читаю</i>'
      : b.status === "wish"
        ? '<i class="badge wish">Куплю</i>'
        : "";

  card.innerHTML =
    `<div class="cover" style="background:linear-gradient(160deg,${b.c1},${b.c2})">` +
    `<span class="cover-title">${esc(b.title)}</span>` +
    `<span class="cover-author">${esc(b.author)}</span>${badge}</div>` +
    `<p class="book-line" title="${esc(b.title)}">${esc(b.title)}</p>` +
    `<p class="book-sub mono">${esc(b.author)} · ${b.year ?? "—"}</p>`;
  return card;
}

function moreTileNode() {
  const tile = document.createElement("div");
  tile.className = "more-tile";
  tile.innerHTML = `+${(READ_TOTAL - READ_SHOWN).toLocaleString("ru-RU")}<br>ещё`;
  return tile;
}

function renderShelves({ bornTitle = null } = {}) {
  [["reading", "shelf-reading"], ["read", "shelf-read"], ["wish", "shelf-wish"]].forEach(
    ([status, id]) => {
      const list = $(`#${id}`);
      list.textContent = "";
      BOOKS.filter((b) => b.status === status).forEach((b, idx) => {
        if (status === "read" && idx >= READ_SHOWN) return;
        const node = bookNode(b);
        if (bornTitle && b.title === bornTitle) node.classList.add("born");
        list.append(node);
      });
      if (status === "read") list.append(moreTileNode());
    },
  );
  applyVisibility();
}

/* ─────────────────── Фильтры и поиск ─────────────────── */
function applyVisibility() {
  let anyVisible = false;
  $$(".shelf").forEach((shelf) => {
    const status = shelf.dataset.shelf;
    const shelfOk = state.filter === "all" || state.filter === status;
    let visible = 0;
    $$(".book", shelf).forEach((book) => {
      const q = state.query.trim().toLowerCase();
      const bookOk = !q || book.dataset.search.includes(q);
      book.hidden = !bookOk;
      if (bookOk) visible++;
    });
    const more = $(".more-tile", shelf);
    if (more) more.hidden = !shelfOk || state.query.trim() !== "";
    const show = shelfOk && visible > 0;
    shelf.hidden = !show;
    if (show) anyVisible = true;
  });
  $("#emptyNote").hidden = anyVisible;
}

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
      applyVisibility();
    });
  });

  const search = $("#searchInput");
  search.addEventListener("input", () => {
    state.query = search.value;
    applyVisibility();
  });
  search.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      search.value = "";
      state.query = "";
      applyVisibility();
      search.blur();
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "/") return;
    const tag = document.activeElement ? document.activeElement.tagName : "";
    if (tag !== "INPUT" && tag !== "TEXTAREA") {
      e.preventDefault();
      search.focus();
    }
  });
}

/* ─────────────────── Скан ISBN ─────────────────── */
/* чек-сумма ISBN-13: сумма цифр на нечётных местах + ×3 на чётных */
function isbn13Valid(digits) {
  if (!/^\d{13}$/.test(digits)) return false;
  let sum = 0;
  for (let i = 0; i < 13; i++) {
    sum += Number(digits[i]) * (i % 2 === 0 ? 1 : 3);
  }
  return sum % 10 === 0;
}

function nextScanBook() {
  const b = SCAN_POOL[scanPoolIdx % SCAN_POOL.length];
  scanPoolIdx++;
  return { ...b, status: "read" };
}

function bindScan() {
  const btn = $("#scanBtn");
  const input = $("#isbnInput");
  const zone = $("#scanZone");
  const error = $("#scanError");
  let busy = false;

  const run = () => {
    if (busy) return;
    const digits = input.value.replace(/[^0-9]/g, "");
    if (!isbn13Valid(digits)) {
      error.hidden = false;
      return;
    }
    error.hidden = true;
    busy = true;
    btn.disabled = true;

    const commit = () => {
      zone.classList.remove("scanning");
      busy = false;
      btn.disabled = false;

      const known = SCAN_POOL[0];
      if (digits === DEMO_ISBN) {
        /* демонстрационный ISBN — «Граф Монте-Кристо» */
      }
      const book = digits === DEMO_ISBN ? { ...known, status: "read" } : nextScanBook();

      if (catalogTitles.has(book.title.toLowerCase())) {
        toast(`«${book.title}» уже в каталоге — дубль отсечён`);
        return;
      }
      BOOKS.unshift(book);
      catalogTitles.add(book.title.toLowerCase());

      renderShelves({ bornTitle: book.title });
      const volEl = $("#volCount");
      if (volEl) volEl.textContent = "1 044";
      toast(`Внесена в каталог: «${book.title}» · ${book.author}`);
    };

    if (REDUCED) {
      commit();
      return;
    }
    zone.classList.add("scanning");
    setTimeout(commit, 900);
  };

  btn.addEventListener("click", run);
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      run();
    }
  });
  input.addEventListener("input", () => {
    error.hidden = true;
  });

  /* кнопка в топбаре переводит к панели скана (на мобиле она ниже полок)
     и ставит фокус в поле ISBN */
  $("#scanFocusBtn").addEventListener("click", () => {
    const panel = $("#scanPanel");
    panel.scrollIntoView({ behavior: REDUCED ? "auto" : "smooth", block: "center" });
    input.focus({ preventScroll: true });
    panel.style.boxShadow = "0 0 0 3px var(--copper-soft)";
    setTimeout(() => {
      panel.style.boxShadow = "";
    }, 1200);
  });
}

/* ─────────────────── Кольцо цели года ─────────────────── */
function bindRing() {
  const ring = $("#ringVal");
  const num = $("#ringNum");
  const done = 68;
  const goal = 75;
  if (REDUCED) {
    ring.style.strokeDashoffset = String(100 - (done / goal) * 100);
    num.textContent = String(done);
    return;
  }
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      ring.style.strokeDashoffset = String(100 - (done / goal) * 100);
    });
  });
  /* число докручивается вместе с кольцом */
  const t0 = performance.now();
  const dur = 1200;
  const step = (t) => {
    const k = Math.min(1, (t - t0) / dur);
    num.textContent = String(Math.round(done * (1 - Math.pow(1 - k, 3))));
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/* ─────────────────── Старт ─────────────────── */
bindFilters();
bindScan();
bindRing();
renderShelves();

console.log(
  "%c BookShelf ",
  "background:linear-gradient(135deg,#d08b5b,#a5653a);color:#241108;padding:2px 8px;border-radius:4px;font-weight:700",
  "Витринное демо: 24 книги из коллекции, скан ISBN с проверкой чек-суммы — локально, без сети. Попробуйте изменить код и «отсканировать».",
);
