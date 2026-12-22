/* ═══════════════════════════════════════════════════════════════
   NOVA Coffee — вся интерактивность витрины (vanilla, без зависимостей)
   01 прелоадер · 02 посимвольный заголовок · 03 курсор · 04 магнит
   05 tilt · 06 reveal · 07 счётчики · 08 скролл (прогресс/шапка/параллакс)
   09 «открыто/закрыто» · 10 фильтр меню · 11 активная секция
   12 мобильное меню · 13 модалка брони
   ═══════════════════════════════════════════════════════════════ */
(() => {
  "use strict";

  /* ── хелперы ── */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const lerp = (a, b, t) => a + (b - a) * t;
  const easeOut = (t) => 1 - Math.pow(1 - t, 3);

  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;

  document.body.classList.add("js");

  /* ─────────────────────────────────────────────────────────────
     09. «Открыто / закрыто» (рано: бейджи нужны до всего остального)
     ───────────────────────────────────────────────────────────── */
  const UPDATE_STATUS = () => {
    const now = new Date();
    const h = now.getHours() + now.getMinutes() / 60;
    const open = h >= 8 && h < 23;
    const text = open
      ? "открыто до 23:00"
      : h < 8
        ? "закрыто · откроемся в 08:00"
        : "закрыто · открытие в 08:00";

    $$("[data-open-badge]").forEach((dot) => dot.classList.toggle("is-closed", !open));
    $$("[data-open-text]").forEach((el) => (el.textContent = text));
    return open;
  };
  UPDATE_STATUS();
  setInterval(UPDATE_STATUS, 60_000);

  /* ─────────────────────────────────────────────────────────────
     01. Прелоадер: счётчик 0→100, «кофе» поднимается в чашке,
         затем шторка вверх и запуск шага 02/06
     ───────────────────────────────────────────────────────────── */
  const preloader = $("#preloader");
  const preloadCount = $("#preloadCount");
  const preloadBar = $("#preloadBar");
  const coffeeFill = $("#coffeeFill");
  const PRELOAD_MS = window.__novaFast ? 420 : 1250;

  const finishPreload = () => {
    preloader.classList.add("is-done");
    document.body.classList.add("is-loaded");
    initReveals();
    setTimeout(() => {
      preloader.style.display = "none";
      preloader.setAttribute("aria-hidden", "true");
    }, 1000);
  };

  if (reduced) {
    preloadCount.textContent = "100";
    preloadBar.style.width = "100%";
    finishPreload();
  } else {
    const start = performance.now();
    const tick = (t) => {
      const p = Math.min((t - start) / PRELOAD_MS, 1);
      const v = Math.round(easeOut(p) * 100);
      preloadCount.textContent = v;
      preloadBar.style.width = `${v}%`;
      if (coffeeFill) coffeeFill.style.transform = `translateY(${(1 - p) * 42}px)`;
      if (p < 1) requestAnimationFrame(tick);
      else setTimeout(finishPreload, 160);
    };
    requestAnimationFrame(tick);
  }

  /* ─────────────────────────────────────────────────────────────
     02. Посимвольное появление заголовка hero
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
        else frag.appendChild(node.cloneNode(true)); // <br> остаётся
      });

      h1.textContent = "";
      h1.appendChild(frag);
      h1.setAttribute("aria-hidden", "true"); // имя заголовку даёт aria-label
    }
  }

  /* ─────────────────────────────────────────────────────────────
     03. Кастомный курсор (точка + кольцо, lerp)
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
        !!e.target.closest("a, button, select, input, [data-tilt], .m-card, .loc-card, .stat")
      );
    }, { passive: true });

    addEventListener("mousedown", () => cursor.classList.add("is-down"));
    addEventListener("mouseup", () => cursor.classList.remove("is-down"));
    document.documentElement.addEventListener("mouseleave", () => (cursor.style.opacity = "0"));
    document.documentElement.addEventListener("mouseenter", () => (cursor.style.opacity = "1"));
  }

  /* ─────────────────────────────────────────────────────────────
     04. Магнитные кнопки: притяжение к курсору в радиусе
     ───────────────────────────────────────────────────────────── */
  if (fine && !reduced) {
    $$(".nav-cta, .hero-actions .btn, .cta .btn, .mobile-menu-cta").forEach((el) => {
      const R = 110;
      const strength = el.classList.contains("nav-cta") ? 0.25 : 0.32;

      el.addEventListener("mousemove", (e) => {
        const r = el.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        const dist = Math.hypot(dx, dy);
        const pull = Math.max(0, 1 - dist / R);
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
     05. Tilt-эффект карточек меню
     ───────────────────────────────────────────────────────────── */
  if (fine && !reduced) {
    $$("[data-tilt]").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        card.style.transition = "transform .08s ease-out";
        card.style.transform = `perspective(720px) rotateX(${(-py * 6).toFixed(2)}deg) rotateY(${(px * 7).toFixed(2)}deg) translateY(-3px)`;
      });
      card.addEventListener("mouseleave", () => {
        card.style.transition = "transform .55s cubic-bezier(.22,1,.36,1)";
        card.style.transform = "";
      });
    });
  }

  /* ─────────────────────────────────────────────────────────────
     06. Reveal-анимации (запускаются после прелоадера)
     ───────────────────────────────────────────────────────────── */
  function initReveals() {
    if (reduced) {
      $$(".reveal-fade, [data-reveal-words]").forEach((el) => el.classList.add("in"));
      return;
    }

    /* слова заголовков обоих «о нас» — оборачиваем в маски */
    $$("[data-reveal-words]").forEach((el) => {
      if (el.dataset.done) return;
      el.dataset.done = "1";
      let i = 0;
      const wrap = (node) => {
        [...node.childNodes].forEach((child) => {
          if (child.nodeType === Node.TEXT_NODE) {
            const frag = document.createDocumentFragment();
            child.textContent.split(/(\s+)/).forEach((part) => {
              if (part === "") return;
              if (/^\s+$/.test(part)) {
                frag.appendChild(document.createTextNode(" "));
                return;
              }
              const mask = document.createElement("span");
              mask.className = "w";
              const inner = document.createElement("span");
              inner.style.setProperty("--i", i++);
              inner.textContent = part;
              mask.appendChild(inner);
              frag.appendChild(mask);
            });
            node.replaceChild(frag, child);
          } else if (child.nodeType === Node.ELEMENT_NODE && child.tagName !== "BR") {
            wrap(child);
          }
        });
      };
      wrap(el);
    });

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

    $$(".reveal-fade, [data-reveal-words]").forEach((el) => io.observe(el));
  }

  /* ─────────────────────────────────────────────────────────────
     07. Счётчики (при входе в экран)
     ───────────────────────────────────────────────────────────── */
  {
    const stats = $$("[data-count]");
    const animate = (el) => {
      const target = parseFloat(el.dataset.count);
      if (reduced) {
        el.textContent = target;
        return;
      }
      const dur = 1500;
      const t0 = performance.now();
      const step = (t) => {
        const p = Math.min((t - t0) / dur, 1);
        el.textContent = Math.round(easeOut(p) * target);
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            animate(e.target);
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.5 }
    );
    stats.forEach((el) => io.observe(el));
  }

  /* ─────────────────────────────────────────────────────────────
     08. Скролл: прогресс-бар, шапка, парение, параллакс
     ───────────────────────────────────────────────────────────── */
  {
    const nav = $("#nav");
    const bar = $("#progressBar");
    const pxEls = $$("[data-parallax]"); // translate-свойство, композиция с CSS-анимациями
    /* В одноколоночной вёрстке (≤1080px) параллакс чашки уводил её вниз
       поверх следующих секций и обрезал по нижней кромке hero — отключаем
       и сбрасываем inline-translate. */
    const parallaxOff = matchMedia("(max-width: 1080px)");
    let ticking = false;

    const onScroll = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
      nav.classList.toggle("is-scrolled", y > 28);
      document.body.classList.toggle("is-scrolled-away", y > 160);

      if (!reduced && !parallaxOff.matches) {
        for (const el of pxEls) {
          el.style.translate = `0 ${(y * parseFloat(el.dataset.parallax)).toFixed(1)}px`;
        }
      } else {
        for (const el of pxEls) el.style.translate = "";
      }
      ticking = false;
    };

    addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(onScroll);
        }
      },
      { passive: true }
    );
    /* переход через брейкпоинт (поворот/ресайз): сразу снять или вернуть параллакс */
    parallaxOff.addEventListener("change", onScroll);
    onScroll();
  }

  /* ─────────────────────────────────────────────────────────────
     10. Фильтр меню
     ───────────────────────────────────────────────────────────── */
  {
    const chips = $$(".filter-chip");
    const cards = $$("#menuGrid .m-card");

    chips.forEach((chip) => {
      chip.addEventListener("click", () => {
        if (chip.classList.contains("is-active")) return;
        chips.forEach((c) => c.classList.remove("is-active"));
        chip.classList.add("is-active");
        const f = chip.dataset.filter;

        cards.forEach((card) => {
          const match = f === "all" || card.dataset.cat === f;
          if (match) {
            card.style.display = "";
            requestAnimationFrame(() => card.classList.remove("is-hidden"));
          } else {
            card.classList.add("is-hidden");
            setTimeout(() => {
              if (card.classList.contains("is-hidden")) card.style.display = "none";
            }, 290);
          }
        });
      });
    });
  }

  /* ─────────────────────────────────────────────────────────────
     11. Активная ссылка в шапке
     ───────────────────────────────────────────────────────────── */
  {
    const sections = $$("main section[id], footer[id]");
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
     12. Мобильное меню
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
     13. Модалка брони
     ───────────────────────────────────────────────────────────── */
  const modalEl = $("#bookingModal");
  const formView = $("#bookingFormView");
  const successView = $("#bookingSuccess");
  const form = $("#bookingForm");
  const fName = $("#fName");
  const fPhone = $("#fPhone");
  const fDate = $("#fDate");
  const fTime = $("#fTime");
  const fLocation = $("#fLocation");
  const fNote = $("#fNote");
  const guestsValue = $("#guestsValue");
  let guests = 2;
  let lastTrigger = null;

  /* время: 10:00 – 22:00 */
  for (let h = 10; h <= 22; h++) {
    const opt = document.createElement("option");
    opt.value = `${h}:00`;
    opt.textContent = `${h}:00`;
    fTime.appendChild(opt);
  }
  fTime.value = "19:00";

  /* дата: не раньше сегодня */
  const todayISO = new Date().toISOString().slice(0, 10);
  fDate.min = todayISO;
  fDate.value = todayISO;

  const pluralGuests = (n) => {
    const m10 = n % 10, m100 = n % 100;
    if (m10 === 1 && m100 !== 11) return "гость";
    if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return "гостя";
    return "гостей";
  };

  const MONTHS = [
    "января", "февраля", "марта", "апреля", "мая", "июня",
    "июля", "августа", "сентября", "октября", "ноября", "декабря",
  ];

  const openModal = (trigger) => {
    lastTrigger = trigger || null;

    // предзаполнение из дат триггера
    if (trigger) {
      const note = trigger.dataset.note;
      const loc = trigger.dataset.location;
      if (loc && [...fLocation.options].some((o) => o.value === loc)) fLocation.value = loc;
      if (note) fNote.value = note;
    }

    formView.hidden = false;
    successView.hidden = true;
    successView.classList.remove("play");

    modalEl.classList.add("is-open");
    modalEl.setAttribute("aria-hidden", "false");
    document.documentElement.classList.add("no-scroll");

    setTimeout(() => fName.focus({ preventScroll: true }), 120);
  };

  const closeModal = () => {
    modalEl.classList.remove("is-open");
    modalEl.setAttribute("aria-hidden", "true");
    document.documentElement.classList.toggle("no-scroll", menuOpen);
    if (lastTrigger) lastTrigger.focus({ preventScroll: true });
    lastTrigger = null;
  };

  $$("[data-open-booking]").forEach((btn) =>
    btn.addEventListener("click", () => openModal(btn))
  );
  $$("[data-close-booking]").forEach((el) => el.addEventListener("click", closeModal));

  addEventListener("keydown", (e) => {
    if (!modalEl.classList.contains("is-open")) return;
    if (e.key === "Escape") closeModal();
    /* простой фокус-трап */
    if (e.key === "Tab") {
      const focusable = $$(
        "button, input, select, textarea, a[href]",
        $(".modal-card", modalEl)
      ).filter((el) => !el.closest("[hidden]") && !el.disabled);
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

  /* маска телефона: +7 (999) 123-45-67 */
  fPhone.addEventListener("input", () => {
    let d = fPhone.value.replace(/\D/g, "");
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
    fPhone.value = out;
  });

  /* степпер гостей */
  const renderGuests = () => {
    guestsValue.textContent = guests;
    $('[data-step="-1"]').disabled = guests <= 1;
    $('[data-step="1"]').disabled = guests >= 8;
  };
  $$(".step-btn").forEach((btn) =>
    btn.addEventListener("click", () => {
      guests = Math.min(8, Math.max(1, guests + Number(btn.dataset.step)));
      renderGuests();
    })
  );
  renderGuests();

  /* ошибки полей */
  const setError = (input, on) => {
    input.closest(".field").classList.toggle("is-error", on);
    if (on) input.addEventListener("input", () => setError(input, false), { once: true });
  };

  /* отправка → экран успеха */
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const digits = fPhone.value.replace(/\D/g, "");
    const badName = fName.value.trim().length < 2;
    const badPhone = !(digits.length === 11 && digits.startsWith("7"));
    const badDate = !fDate.value || fDate.value < todayISO;

    setError(fName, badName);
    setError(fPhone, badPhone);
    setError(fDate, badDate);

    if (badName || badPhone || badDate) {
      (badName ? fName : badPhone ? fPhone : fDate).focus();
      return;
    }

    /* сформировать сводку */
    const [yy, mm, dd] = fDate.value.split("-");
    const humanDate = `${Number(dd)} ${MONTHS[Number(mm) - 1]} ${yy}`;
    const note = fNote.value.trim();

    $("#sumLocation").textContent = fLocation.value;
    $("#sumWhen").textContent = `${humanDate} · ${fTime.value}`;
    $("#sumGuests").textContent = `${guests} ${pluralGuests(guests)}`;
    $("#sumName").textContent = fName.value.trim();
    $("#sumNote").textContent = note || "—";
    $("#sumNoteWrap").style.display = note ? "" : "none";
    $("#successCode").textContent = `NK-${1000 + Math.floor(Math.random() * 9000)}`;

    formView.hidden = true;
    successView.hidden = false;
    requestAnimationFrame(() => successView.classList.add("play"));
  });

  /* «Оформить ещё бронь» — назад к форме */
  $("#resetBooking").addEventListener("click", () => {
    successView.hidden = true;
    successView.classList.remove("play");
    formView.hidden = false;
    fNote.value = "";
    setTimeout(() => fLocation.focus({ preventScroll: true }), 60);
  });

  /* ── пасхалка в консоли ── */
  console.log(
    "%cNOVA COFFEE ☕\n%cкофе, вокруг которого собираются люди · бронь NK-открыта",
    "font:700 22px monospace;color:#c98a3e",
    "font:12px monospace;color:#8a5a2e"
  );
})();
