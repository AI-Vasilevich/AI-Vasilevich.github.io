/* ═══════════════════════════════════════════════════════════════
   FitPulse Gym — вся интерактивность витрины (vanilla)
   01 прелоадер «кардиограмма» · 02 посимвольный заголовок · 03 курсор
   04 магнит · 05 tilt · 06 reveal · 07 счётчики · 08 скролл
   09 «мы открыты 07–23» · 10 пульс зала (бары часы + ближайшая группа)
   11 расписание (вкладки дней, «идёт сейчас», загрузка) · 12 калькулятор
   13 нав-линки · 14 мобильное меню · 15 модалка записи (слоты)
   ═══════════════════════════════════════════════════════════════ */
(() => {
  "use strict";

  /* ── хелперы ── */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const lerp = (a, b, t) => a + (b - a) * t;
  const easeOut = (t) => 1 - Math.pow(1 - t, 3);
  const fmt = (n) => n.toLocaleString("ru-RU");

  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;

  document.documentElement.classList.add("js");

  const nowDate = () => new Date();
  const dayIdx = (d) => (d.getDay() + 6) % 7; // ПН = 0
  const minutesNow = (d) => d.getHours() * 60 + d.getMinutes();

  /* ─────────────────────────────────────────────────────────────
     09. «Мы открыты 07–23» (бейджи в хиро)
     ───────────────────────────────────────────────────────────── */
  const UPDATE_STATUS = () => {
    const h = nowDate().getHours();
    const open = h >= 7 && h < 23;
    const text = open
      ? `мы открыты — до 23:00 (${23 - h} ч в запасе)`
      : h < 7
        ? "откроемся в 07:00"
        : "закрыто — записи на завтра открыты";
    $$("[data-open-badge]").forEach((d) => d.classList.toggle("is-closed", !open));
    $$("[data-open-text]").forEach((el) => (el.textContent = text));
    return open;
  };
  UPDATE_STATUS();
  setInterval(UPDATE_STATUS, 60_000);

  /* ─────────────────────────────────────────────────────────────
     01. Прелоадер: кардиограмма рисуется, пульс 72 → 160
     ───────────────────────────────────────────────────────────── */
  const preloader = $("#preloader");
  const preloadBpm = $("#preloadBpm");
  const preloadBar = $("#preloadBar");
  const ecgPath = $("#ecgPath");
  const PRELOAD_MS = 1350;

  const finishPreload = () => {
    preloader.classList.add("is-done");
    document.body.classList.add("is-loaded");
    initReveals();
    setTimeout(() => {
      preloader.style.display = "none";
    }, 1100);
  };

  if (reduced) {
    preloadBpm.textContent = "160";
    preloadBar.style.width = "100%";
    if (ecgPath) ecgPath.style.strokeDasharray = "none";
    finishPreload();
  } else {
    const ecgLen = ecgPath ? ecgPath.getTotalLength() : 0;
    if (ecgPath) {
      ecgPath.style.strokeDasharray = String(ecgLen);
      ecgPath.style.strokeDashoffset = String(ecgLen);
    }
    const t0 = performance.now();
    const tick = (t) => {
      const p = Math.min((t - t0) / PRELOAD_MS, 1);
      const e = easeOut(p);
      preloadBpm.textContent = String(Math.round(72 + e * 88)).padStart(3, "0");
      preloadBar.style.width = `${Math.round(e * 100)}%`;
      if (ecgPath) ecgPath.style.strokeDashoffset = Math.max(0, ecgLen * (1 - e));
      if (p < 1) requestAnimationFrame(tick);
      else setTimeout(finishPreload, 200);
    };
    requestAnimationFrame(tick);
  }

  /* ─────────────────────────────────────────────────────────────
     02. Посимвольный заголовок хиро (condensed, skew)
     ───────────────────────────────────────────────────────────── */
  {
    const h1 = $("#heroTitle");
    if (h1) {
      const frag = document.createDocumentFragment();
      let i = 0;
      const splitNode = (text) => {
        text.split(/(\s+)/).forEach((part) => {
          if (part === "") return;
          if (/^\s+$/.test(part)) {
            frag.appendChild(document.createTextNode(" "));
            return;
          }
          const word = document.createElement("span");
          word.className = "word";
          for (const ch of part) {
            const s = document.createElement("span");
            s.className = "ch";
            s.style.setProperty("--i", i++);
            s.textContent = ch;
            word.appendChild(s);
          }
          frag.appendChild(word);
        });
      };
      [...h1.childNodes].forEach((node) => {
        if (node.nodeType === Node.TEXT_NODE) splitNode(node.textContent);
        else frag.appendChild(node.cloneNode(true));
      });
      const vis = document.createElement("span");
      vis.setAttribute("aria-hidden", "true");
      vis.appendChild(frag);
      h1.textContent = "";
      h1.appendChild(vis);
    }
  }

  /* ─────────────────────────────────────────────────────────────
     03. Курсор (точка + кольцо)
     ───────────────────────────────────────────────────────────── */
  if (fine && !reduced) {
    const cursor = $(".cursor");
    const dot = $(".cursor-dot");
    const ring = $(".cursor-ring");
    let mx = -100, my = -100, rx = -100, ry = -100, shown = false;

    addEventListener("mousemove", (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (!shown) {
        shown = true;
        rx = mx;
        ry = my;
        cursor.style.opacity = "1";
      }
      dot.style.translate = `${mx}px ${my}px`;
    }, { passive: true });

    const loop = () => {
      rx = lerp(rx, mx, 0.17);
      ry = lerp(ry, my, 0.17);
      ring.style.translate = `${rx}px ${ry}px`;
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);

    addEventListener("mouseover", (e) => {
      cursor.classList.toggle(
        "is-hover",
        !!e.target.closest("a, button, select, input, textarea, [data-tilt], .sched-row, .t-card, .price-card, .win-card, .stat, .chip")
      );
    }, { passive: true });

    addEventListener("mousedown", () => cursor.classList.add("is-down"));
    addEventListener("mouseup", () => cursor.classList.remove("is-down"));
    document.documentElement.addEventListener("mouseleave", () => (cursor.style.opacity = "0"));
    document.documentElement.addEventListener("mouseenter", () => (cursor.style.opacity = "1"));
  }

  /* ─────────────────────────────────────────────────────────────
     04. Магнитные кнопки
     ───────────────────────────────────────────────────────────── */
  if (fine && !reduced) {
    $$(".nav-cta, .hero-actions .btn, .cta .btn, .mobile-menu-cta").forEach((el) => {
      const R = 110;
      const strength = el.classList.contains("nav-cta") ? 0.25 : 0.32;
      el.addEventListener("mousemove", (e) => {
        const r = el.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        const pull = Math.max(0, 1 - Math.hypot(dx, dy) / R);
        el.style.transition = "translate .1s ease-out";
        el.style.translate = `${dx * pull * strength}px ${dy * pull * strength}px`;
      });
      el.addEventListener("mouseleave", () => {
        el.style.transition = "translate .45s cubic-bezier(.22,1,.36,1)";
        el.style.translate = "0 0";
      });
    });
  }

  /* ─────────────────────────────────────────────────────────────
     05. Tilt (пульс-виджет + карточки тренеров/тарифов)
     ───────────────────────────────────────────────────────────── */
  if (fine && !reduced) {
    $$("[data-tilt]").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        card.style.transition = "transform .08s ease-out";
        card.style.transform = `perspective(720px) rotateX(${(-py * 5).toFixed(2)}deg) rotateY(${(px * 6).toFixed(2)}deg) translateY(-3px)`;
      });
      card.addEventListener("mouseleave", () => {
        card.style.transition = "transform .55s cubic-bezier(.22,1,.36,1)";
        card.style.transform = "";
      });
    });
  }

  /* ─────────────────────────────────────────────────────────────
     06 + 07. Reveal и счётчики (после прелоадера)
     ───────────────────────────────────────────────────────────── */
  function initReveals() {
    if (reduced) {
      $$(".reveal-fade").forEach((el) => el.classList.add("in"));
      $$("[data-count]").forEach((el) => (el.textContent = fmt(parseFloat(el.dataset.count))));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -40px", threshold: 0.12 }
    );
    $$(".reveal-fade").forEach((el) => io.observe(el));

    const ioNum = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target;
          const target = parseFloat(el.dataset.count);
          const dur = 1500;
          const t0 = performance.now();
          const step = (t) => {
            const p = Math.min((t - t0) / dur, 1);
            el.textContent = fmt(Math.round(easeOut(p) * target));
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
          ioNum.unobserve(el);
        }
      },
      { threshold: 0.5 }
    );
    $$("[data-count]").forEach((el) => ioNum.observe(el));
  }

  /* ─────────────────────────────────────────────────────────────
     08. Скролл: прогресс, шапка
     ───────────────────────────────────────────────────────────── */
  {
    const nav = $("#nav");
    const bar = $("#progressBar");
    let ticking = false;
    const onScroll = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
      nav.classList.toggle("is-scrolled", y > 28);
      ticking = false;
    };
    addEventListener("scroll", () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(onScroll);
      }
    }, { passive: true });
    onScroll();
  }

  /* ─────────────────────────────────────────────────────────────
     10. ПУЛЬС ЗАЛА: бары по часам 07–23 + ближайшая группа
     ───────────────────────────────────────────────────────────── */
  const HOUR_LOAD = { 7: 8, 8: 16, 9: 24, 10: 30, 11: 33, 12: 27, 13: 21, 14: 17, 15: 22, 16: 31, 17: 44, 18: 61, 19: 78, 20: 84, 21: 62, 22: 34, 23: 10 };

  {
    const wrap = $("#pulseBars");
    const d = nowDate();
    const hNow = d.getHours();

    for (let h = 7; h <= 23; h++) {
      const b = document.createElement("i");
      b.className = "pulse-bar";
      const v = HOUR_LOAD[h] ?? 0;
      b.style.height = Math.max(8, Math.round((v / 90) * 100)) + "%";
      if (h === hNow) b.classList.add("is-now");
      else if (h < hNow || v === 0) b.classList.add("is-dead");
      wrap.appendChild(b);
    }

    const render = () => {
      const cur = nowDate();
      const h = cur.getHours();
      const v = HOUR_LOAD[h];
      const jitter = Math.round(Math.sin(cur.getMinutes() / 60 * Math.PI * 2) * 3);
      const people = Math.max(0, (v ?? 0) + jitter);
      $("#pulsePeople").textContent = h >= 7 && h < 23 ? "~" + people : "0";
    };
    render();
    setInterval(render, 45_000);

    /* до ближайшей группы — SCHEDULE объявлен ниже, поэтому лениво и с первым тиком после скрипта */
    let allStarts = null;
    const startsPool = () =>
      allStarts || (allStarts = Object.values(SCHEDULE).flat().map((r) => r.m).sort((a, b) => a - b));
    const updNext = () => {
      const d = nowDate();
      const m = minutesNow(d);
      const next = startsPool().find((s) => s > m);
      $("#pulseNext").textContent = next
        ? `${Math.floor(next / 60)}:${String(next % 60).padStart(2, "0")}`
        : "07:30";
    };
    setTimeout(updNext, 0); // после инициализации SCHEDULE
    setInterval(updNext, 60_000);
  }

  /* ─────────────────────────────────────────────────────────────
     11. РАСПИСАНИЕ: данные, вкладки дней, «идёт сейчас»
     ───────────────────────────────────────────────────────────── */
  const DAYS = [
    { short: "ПН", full: "Понедельник" },
    { short: "ВТ", full: "Вторник" },
    { short: "СР", full: "Среда" },
    { short: "ЧТ", full: "Четверг" },
    { short: "ПТ", full: "Пятница" },
    { short: "СБ", full: "Суббота" },
    { short: "ВС", full: "Воскресенье" },
  ];

  const SCHEDULE = [
    [ // ПН
      { m: 450, zone: "зал 1", name: "Силовой фикс · рама и жим", coach: "М. Дорохов", free: 4, cap: 12 },
      { m: 735, zone: "студия", name: "Цикл · утренний старт", coach: "П. Градиер", free: 5, cap: 14 },
      { m: 1080, zone: "зал 2", name: "Кроссфит WOD", coach: "П. Градиер", free: 4, cap: 10 },
      { m: 1170, zone: "ринг", name: "Бокс · техника на лапах", coach: "И. Байкалов", free: 5, cap: 10 },
      { m: 1260, zone: "бассейн", name: "Свободные дорожки", coach: "И. Байкалов", free: 2, cap: 6 },
    ],
    [ // ВТ
      { m: 450, zone: "зал 1", name: "Силовой фикс · тяга", coach: "М. Дорохов", free: 6, cap: 12 },
      { m: 570, zone: "студия", name: "Йога-флоу", coach: "П. Градиер", free: 7, cap: 12 },
      { m: 1080, zone: "зал 2", name: "Функциональный тренинг · станции", coach: "П. Градиер", free: 3, cap: 10 },
      { m: 1170, zone: "бассейн", name: "Техника кроля · взрослые", coach: "И. Байкалов", free: 4, cap: 8 },
      { m: 1290, zone: "ринг", name: "Спарринг-час", coach: "И. Байкалов", free: 6, cap: 8 },
    ],
    [ // СР
      { m: 450, zone: "зал 1", name: "Силовой фикс · присед", coach: "М. Дорохов", free: 3, cap: 12 },
      { m: 735, zone: "студия", name: "Цикл · интервалы", coach: "П. Градиер", free: 4, cap: 14 },
      { m: 1080, zone: "зал 2", name: "Кроссфит WOD", coach: "П. Градиер", free: 5, cap: 10 },
      { m: 1170, zone: "бассейн", name: "Плавание для новичков", coach: "И. Байкалов", free: 3, cap: 8 },
      { m: 1260, zone: "студия", name: "Стретчинг · мобилити", coach: "П. Градиер", free: 8, cap: 12 },
    ],
    [ // ЧТ
      { m: 450, zone: "зал 1", name: "Силовой фикс · жим и спина", coach: "М. Дорохов", free: 7, cap: 12 },
      { m: 570, zone: "бассейн", name: "Аквазона · мягкий старт", coach: "И. Байкалов", free: 5, cap: 8 },
      { m: 1080, zone: "зал 2", name: "Кроссфит WOD", coach: "П. Градиер", free: 2, cap: 10 },
      { m: 1170, zone: "ринг", name: "Бокс · работа на мешке", coach: "И. Байкалов", free: 4, cap: 10 },
      { m: 1290, zone: "студия", name: "Медитация и дыхание", coach: "П. Градиер", free: 10, cap: 12 },
    ],
    [ // ПТ
      { m: 450, zone: "зал 1", name: "Силовой фикс · база", coach: "М. Дорохов", free: 5, cap: 12 },
      { m: 735, zone: "студия", name: "Цикл · пятничный буст", coach: "П. Градиер", free: 3, cap: 14 },
      { m: 1080, zone: "зал 2", name: "Эстафеты и команды", coach: "П. Градиер", free: 6, cap: 12 },
      { m: 1170, zone: "бассейн", name: "Свободные дорожки", coach: "И. Байкалов", free: 4, cap: 6 },
      { m: 1290, zone: "ринг", name: "Бокс · лёгкий спарринг-час", coach: "И. Байкалов", free: 7, cap: 10 },
    ],
    [ // СБ
      { m: 510, zone: "зал 1", name: "Воскресный силовой", coach: "М. Дорохов", free: 4, cap: 12 },
      { m: 630, zone: "студия", name: "Цикл · выходного дня", coach: "П. Градиер", free: 5, cap: 14 },
      { m: 900, zone: "зал 2", name: "Кроссфит · открытый WOD", coach: "П. Градиер", free: 3, cap: 12 },
      { m: 1020, zone: "ринг", name: "Спарринги по субботам", coach: "И. Байкалов", free: 6, cap: 10 },
      { m: 1140, zone: "бассейн", name: "Семейные дорожки", coach: "И. Байкалов", free: 2, cap: 6 },
    ],
    [ // ВС
      { m: 510, zone: "студия", name: "Йога · мягкое воскресенье", coach: "П. Градиер", free: 9, cap: 12 },
      { m: 690, zone: "зал 1", name: "Восстановительный зал", coach: "М. Дорохов", free: 10, cap: 12 },
      { m: 960, zone: "бассейн", name: "Техника плавания · все уровни", coach: "И. Байкалов", free: 4, cap: 8 },
      { m: 1140, zone: "зал 2", name: "Кроссфит · WOD недели", coach: "П. Градиер", free: 6, cap: 12 },
      { m: 1260, zone: "студия", name: "Стретчинг · вечерняя пара", coach: "П. Градиер", free: 11, cap: 12 },
    ],
  ];

  {
    const tabs = $("#dayTabs");
    const body = $("#schedBody");
    const today = dayIdx(nowDate());
    let active = today;

    DAYS.forEach((d, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "day-tab";
      b.setAttribute("role", "tab");
      b.textContent = d.short;
      b.title = d.full;
      if (i === today) {
        const dot = document.createElement("i");
        dot.className = "day-dot";
        b.appendChild(dot);
      }
      b.addEventListener("click", () => {
        active = i;
        $$(".day-tab", tabs).forEach((x) => x.classList.remove("is-active"));
        b.classList.add("is-active");
        render();
      });
      tabs.appendChild(b);
    });

    const H = (m) => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`;

    function render() {
      const d = nowDate();
      const todayIdx = dayIdx(d);
      const mins = minutesNow(d);
      body.innerHTML = "";

      SCHEDULE[active].forEach((r) => {
        const isToday = active === todayIdx;
        const isLive = isToday && mins >= r.m && mins < r.m + 90;
        const took = r.cap - r.free;
        const row = document.createElement("article");
        row.className = "sched-row" + (isLive ? " is-live" : "");

        row.innerHTML = `
          <p class="sched-time">${H(r.m)}</p>
          <span class="sched-zone">${r.zone}</span>
          <h3 class="sched-name">${r.name}${r.coach ? `<span class="sched-coach">${r.coach}</span>` : ""}</h3>
          <div class="sched-load">
            ${isLive ? '<span class="sched-live-badge"><i></i>идёт</span>' : ""}
            <span class="load-bar${r.free === 0 ? " is-full" : ""}"><i style="width:${Math.round((took / r.cap) * 100)}%"></i></span>
            <span class="sched-seats${r.free === 0 ? " is-full" : ""}">${r.free === 0 ? "мест нет" : `свободно ${r.free}/${r.cap}`}</span>
          </div>`;
        body.appendChild(row);

        /* полоса загрузки отрастает */
        const bar = row.querySelector(".load-bar i");
        if (bar && !reduced) {
          const w = bar.style.width;
          bar.style.width = "0%";
          requestAnimationFrame(() => requestAnimationFrame(() => (bar.style.width = w)));
        }
      });
    }

    render();
    setInterval(render, 60_000);
  }

  /* ─────────────────────────────────────────────────────────────
     12. КАЛЬКУЛЯТОР АБОНЕМЕНТА
     ───────────────────────────────────────────────────────────── */
  {
    const zoneBox = $("#calcZone");
    const periodBox = $("#calcPeriod");
    const price = $("#calcPrice");
    const save = $("#calcSave");

    const zoneName = () => {
      const z = $(".calc-chip.is-active", zoneBox);
      return { 3900: "зал", 4900: "зал + бассейн", 5900: "всё включено" }[z.dataset.base] ?? "зал";
    };

    const update = () => {
      const base = parseFloat($(".calc-chip.is-active", zoneBox).dataset.base);
      const btn = $(".calc-chip.is-active", periodBox);
      const months = parseFloat(btn.dataset.months);
      const disc = parseFloat(btn.dataset.disc);
      const total = Math.round(base * months * (1 - disc / 100));
      const perMonth = Math.round(total / months);
      price.textContent = fmt(total);
      const savePart =
        disc > 0
          ? `выгода ${fmt(Math.round(base * months - total))} ₽ · ${fmt(perMonth)} ₽/мес`
          : `без скидки · ${fmt(perMonth)} ₽/мес`;
      save.innerHTML = `${savePart} · ${zoneName()} · ${months} мес`;
    };

    zoneBox.addEventListener("click", (e) => {
      const chip = e.target.closest(".calc-chip");
      if (!chip || chip.classList.contains("is-active")) return;
      $$(".calc-chip", zoneBox).forEach((c) => {
        c.classList.remove("is-active");
        c.setAttribute("aria-pressed", "false");
      });
      chip.classList.add("is-active");
      chip.setAttribute("aria-pressed", "true");
      update();
    });

    periodBox.addEventListener("click", (e) => {
      const chip = e.target.closest(".calc-chip");
      if (!chip || chip.classList.contains("is-active")) return;
      $$(".calc-chip", periodBox).forEach((c) => {
        c.classList.remove("is-active");
        c.setAttribute("aria-pressed", "false");
      });
      chip.classList.add("is-active");
      chip.setAttribute("aria-pressed", "true");
      update();
    });

    // Чипы периода: подставляем месяцы/скидку (см. разметку data-атрибутов)
    update();
  }

  /* ─────────────────────────────────────────────────────────────
     13. Активная ссылка в шапке
     ───────────────────────────────────────────────────────────── */
  {
    const sections = $$("main section[id]");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          $$(".nav-links a").forEach((a) =>
            a.classList.toggle("is-active", a.getAttribute("href") === `#${e.target.id}`)
          );
        }
      },
      { rootMargin: "-42% 0px -52%" }
    );
    sections.forEach((s) => io.observe(s));
  }

  /* ─────────────────────────────────────────────────────────────
     14. Мобильное меню
     ───────────────────────────────────────────────────────────── */
  const burger = $("#burger");
  const mobileMenu = $("#mobileMenu");
  let menuOpen = false;

  const setMenu = (open) => {
    menuOpen = open;
    burger.classList.toggle("is-open", open);
    mobileMenu.classList.toggle("is-open", open);
    mobileMenu.setAttribute("aria-hidden", String(!open));
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Закрыть меню" : "Открыть меню");
    document.documentElement.classList.toggle("no-scroll", open || modalEl.classList.contains("is-open"));
  };

  burger.addEventListener("click", () => setMenu(!menuOpen));
  $$("[data-mobile-link], [data-mobile-link-btn]").forEach((el) =>
    el.addEventListener("click", () => setMenu(false))
  );

  /* ─────────────────────────────────────────────────────────────
     15. Модалка записи: слот-пикер (дни × время), маска, успех
     ───────────────────────────────────────────────────────────── */
  const modalEl = $("#trialModal");
  const formView = $("#trialFormView");
  const successView = $("#trialSuccess");
  const form = $("#trialForm");
  const tName = $("#tName");
  const tPhone = $("#tPhone");
  const tNote = $("#tNote");
  let lastTrigger = null;

  /* дни: ближайшие три дня, начиная с завтрашнего */
  const TRIAL_SLOTS = [
    { t: "10:00", left: 2 },
    { t: "12:00", left: 1 },
    { t: "14:00", left: 1 },
    { t: "18:00", left: 1 },
    { t: "20:00", left: 1 },
  ];
  let slotDay = 0;
  let slotTimeIndex = 0;
  const fmtLeft = (n) => (n === 1 ? "1 место" : n < 5 ? n + " места" : n + " мест");

  const WD = ["вс", "пн", "вт", "ср", "чт", "пт", "сб"];

  const renderSlotDays = () => {
    const box = $("#slotDays");
    box.innerHTML = "";
    const base = new Date();
    for (let i = 1; i <= 3; i++) {
      const d = new Date(base);
      d.setDate(base.getDate() + i);
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "slot-chip" + (i - 1 === slotDay ? " is-active" : "");
      const label = `${WD[d.getDay()]} ${d.getDate()}.${String(d.getMonth() + 1).padStart(2, "0")}`;
      chip.dataset.label = label;
      chip.innerHTML = `${label}<span class="slot-left">${i === 1 ? "завтра" : "запись открыта"}</span>`;
      chip.setAttribute("aria-pressed", String(i - 1 === slotDay));
      chip.addEventListener("click", () => {
        slotDay = i - 1;
        $$(".slot-chip", box).forEach((c) => c.classList.remove("is-active"));
        chip.classList.add("is-active");
      });
      box.appendChild(chip);
    }
  };

  const renderSlotTimes = () => {
    const box = $("#slotTimes");
    box.innerHTML = "";
    if (slotTimeIndex >= TRIAL_SLOTS.length || TRIAL_SLOTS[slotTimeIndex].left === 0) {
      slotTimeIndex = TRIAL_SLOTS.findIndex((s) => s.left > 0);
      if (slotTimeIndex < 0) slotTimeIndex = 0;
    }
    TRIAL_SLOTS.forEach((s, i) => {
      const chip = document.createElement("button");
      chip.type = "button";
      const off = s.left === 0;
      chip.className = "slot-chip" + (i === slotTimeIndex && !off ? " is-active" : "");
      chip.disabled = off;
      if (off) chip.style.opacity = "0.38";
      chip.innerHTML = `${s.t}<span class="slot-left">${off ? "мест нет" : fmtLeft(s.left)}</span>`;
      chip.setAttribute("aria-pressed", String(i === slotTimeIndex && !off));
      if (!off) {
        chip.addEventListener("click", () => {
          slotTimeIndex = i;
          $$(".slot-chip", box).forEach((c) => c.classList.remove("is-active"));
          chip.classList.add("is-active");
        });
      }
      box.appendChild(chip);
    });
  };

  const openModal = (trigger) => {
    lastTrigger = trigger || null;
    if (trigger) {
      const note = trigger.dataset.slotNote;
      if (note && !tNote.value) tNote.value = note;
    }
    slotDay = 0;
    slotTimeIndex = 0;
    renderSlotDays();
    renderSlotTimes();

    formView.hidden = false;
    successView.hidden = true;
    successView.classList.remove("play");

    modalEl.classList.add("is-open");
    modalEl.setAttribute("aria-hidden", "false");
    document.documentElement.classList.add("no-scroll");

    setTimeout(() => tName.focus({ preventScroll: true }), 140);
  };

  const closeModal = () => {
    modalEl.classList.remove("is-open");
    modalEl.setAttribute("aria-hidden", "true");
    document.documentElement.classList.toggle("no-scroll", menuOpen);
    if (lastTrigger) lastTrigger.focus({ preventScroll: true });
    lastTrigger = null;
  };

  $$("[data-open-trial]").forEach((btn) => btn.addEventListener("click", () => openModal(btn)));
  $$("[data-close-trial]").forEach((el) => el.addEventListener("click", closeModal));

  addEventListener("keydown", (e) => {
    if (!modalEl.classList.contains("is-open")) return;
    if (e.key === "Escape") closeModal();
    if (e.key === "Tab") {
      const focusable = $$("button, input, select, textarea, a[href]", $(".modal-card", modalEl)).filter(
        (el) => !el.closest("[hidden]") && !el.disabled
      );
      if (focusable.length === 0) return;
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

  /* маска телефона */
  tPhone.addEventListener("input", () => {
    let d = tPhone.value.replace(/\D/g, "");
    if (d.startsWith("8")) d = "7" + d.slice(1);
    if (d && d[0] !== "7") d = "7" + d;
    d = d.slice(0, 11);
    let out = "";
    if (d.length) out += "+7";
    if (d.length > 1) out += ` (${d.slice(1, 4)}`;
    if (d.length >= 4) out += ")";
    if (d.length > 4) out += ` ${d.slice(4, 7)}`;
    if (d.length > 7) out += `-${d.slice(7, 9)}`;
    if (d.length > 9) out += `-${d.slice(9, 11)}`;
    tPhone.value = out;
  });

  /* ошибки полей */
  const setError = (input, on) => {
    input.closest(".field").classList.toggle("is-error", on);
    if (on) input.addEventListener("input", () => setError(input, false), { once: true });
  };

  /* отправка → экран успеха */
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const digits = tPhone.value.replace(/\D/g, "");
    const badName = tName.value.trim().length < 2;
    const badPhone = !(digits.length === 11 && digits.startsWith("7"));

    setError(tName, badName);
    setError(tPhone, badPhone);
    if (badName || badPhone) {
      (badName ? tName : tPhone).focus();
      return;
    }

    const note = tNote.value.trim();
    const dayBtn = $$("#slotDays .slot-chip")[slotDay];
    const timeChip = TRIAL_SLOTS[slotTimeIndex];

    $("#sumName").textContent = tName.value.trim();
    $("#sumPhone").textContent = tPhone.value;
    $("#sumDay").textContent = dayBtn ? dayBtn.dataset.label : "—";
    $("#sumTime").textContent = timeChip ? timeChip.t + " · 60 минут" : "—";
    $("#sumNote").textContent = note || "—";
    $("#sumNoteWrap").style.display = note ? "" : "none";
    $("#successCode").textContent = `FP-${1000 + Math.floor(Math.random() * 9000)}`;

    formView.hidden = true;
    successView.hidden = false;
    requestAnimationFrame(() => successView.classList.add("play"));
  });

  /* «Выбрать другой слот» */
  $("#resetTrial").addEventListener("click", () => {
    successView.hidden = true;
    successView.classList.remove("play");
    formView.hidden = false;
    renderSlotDays();
    renderSlotTimes();
    setTimeout(() => tName.focus({ preventScroll: true }), 60);
  });

  /* ── пасхалка в консоли ── */
  console.log(
    "%cFITPULSE GYM ⚡\n%cсильных здесь не держат — их здесь делают",
    "font:700 22px monospace;color:#ff4d3d",
    "font:12px monospace;color:#9aa1a8"
  );
})();
