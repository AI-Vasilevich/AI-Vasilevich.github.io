/* ═══════════════════════════════════════════════════════════════
   Siberia Legal — вся интерактивность витрины (vanilla, без зависимостей)
   01 прелоадер · 02 посимвольный заголовок · 03 курсор · 04 магнит
   05 tilt · 06 reveal · 07 счётчики · 08 скролл (прогресс/шапка/параллакс)
   09 «приём дел до 18:00» · 10 фильтр практик · 11 активная секция
   12 мобильное меню · 13 модалка консультации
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
  document.documentElement.classList.add("js");

  /* ─────────────────────────────────────────────────────────────
     09. «Приём дел до 18:00» (рано: бейджи нужны до прелоадера)
     ───────────────────────────────────────────────────────────── */
  const UPDATE_STATUS = () => {
    const now = new Date();
    const h = now.getHours() + now.getMinutes() / 60;
    const open = h >= 9 && h < 18;
    const text = open
      ? "принимаем дела до 18:00"
      : h < 9
        ? "начнём работу в 09:00"
        : "заявки принимаем — ответ утром";

    $$("[data-open-badge]").forEach((dot) => dot.classList.toggle("is-closed", !open));
    $$("[data-open-text]").forEach((el) => (el.textContent = text));
    return open;
  };
  UPDATE_STATUS();
  setInterval(UPDATE_STATUS, 60_000);

  /* ─────────────────────────────────────────────────────────────
     01. Прелоадер: счётчик 0→100, золото поднимается в чашах весов,
         затем шторка вверх и запуск шага 02/06
     ───────────────────────────────────────────────────────────── */
  const preloader = $("#preloader");
  const preloadCount = $("#preloadCount");
  const preloadBar = $("#preloadBar");
  const fillL = $("#scalesFillL");
  const fillR = $("#scalesFillR");
  const PRELOAD_MS = window.__slFast ? 420 : 1250;

  const finishPreload = () => {
    preloader.classList.add("is-done");
    document.body.classList.add("is-loaded");
    initReveals();
    setTimeout(() => {
      preloader.style.display = "none";
      preloader.setAttribute("aria-hidden", "true");
    }, 1100);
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
      /* чаши «наполняются» навстречу друг другу */
      if (fillL) fillL.style.transform = `translateY(${(1 - p) * 14}px)`;
      if (fillR) fillR.style.transform = `translateY(${(1 - p) * 14}px)`;
      if (p < 1) requestAnimationFrame(tick);
      else setTimeout(finishPreload, 180);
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
        !!e.target.closest("a, button, select, input, textarea, [data-tilt], .p-card, .case-card, .t-card, .stat, .chip")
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
     05. Tilt-эффект карточек практик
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

    /* слова заголовка «о фирме» — оборачиваем в маски */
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
      const dur = 1600;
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
     08. Скролл: прогресс-бар, шапка, параллакс
     ───────────────────────────────────────────────────────────── */
  {
    const nav = $("#nav");
    const bar = $("#progressBar");
    const pxEls = $$("[data-parallax]"); // translate — композиция с CSS-анимациями
    const pxOff = matchMedia("(max-width: 1024px)"); // в одну колонку параллакс не нужен
    let ticking = false;

    const onScroll = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
      nav.classList.toggle("is-scrolled", y > 28);

      if (!reduced) {
        for (const el of pxEls) {
          // На узких экранах фото скроллилось поверх текста следующей
          // секции и отрывалось от тегов — отключаем параллакс.
          el.style.translate = pxOff.matches
            ? ""
            : `0 ${(y * parseFloat(el.dataset.parallax)).toFixed(1)}px`;
        }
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
    onScroll();
  }

  /* ─────────────────────────────────────────────────────────────
     10. Фильтр практик
     ───────────────────────────────────────────────────────────── */
  {
    const chips = $$(".practice-filters .filter-chip");
    const cards = $$("#practiceGrid .p-card");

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
     13. Модалка консультации
     ───────────────────────────────────────────────────────────── */
  const modalEl = $("#consultModal");
  const formView = $("#consultFormView");
  const successView = $("#consultSuccess");
  const form = $("#consultForm");
  const cName = $("#cName");
  const cPhone = $("#cPhone");
  const cNote = $("#cNote");
  let lastTrigger = null;

  const openModal = (trigger) => {
    lastTrigger = trigger || null;

    /* предзаполнение «сути» из дат триггера (карточка практики) */
    if (trigger) {
      const note = trigger.dataset.note;
      if (note && !cNote.value) cNote.value = note;
      /* тема по подписи кнопки: «Анна Ковалёва» и т.п. */
      const who = (trigger.dataset.note || "").match(/: ([А-ЯЁ][а-яё]+ [А-ЯЁ][а-яё]+)/);
      if (who) {
        const topicInput = $$(".topic-chip input").find((i) => i.checked);
        if (!topicInput) cNote.value = note;
      }
    }

    formView.hidden = false;
    successView.hidden = true;
    successView.classList.remove("play");

    modalEl.classList.add("is-open");
    modalEl.setAttribute("aria-hidden", "false");
    document.documentElement.classList.add("no-scroll");

    setTimeout(() => cName.focus({ preventScroll: true }), 140);
  };

  const closeModal = () => {
    modalEl.classList.remove("is-open");
    modalEl.setAttribute("aria-hidden", "true");
    document.documentElement.classList.toggle("no-scroll", menuOpen);
    if (lastTrigger) lastTrigger.focus({ preventScroll: true });
    lastTrigger = null;
  };

  $$("[data-open-consult]").forEach((btn) =>
    btn.addEventListener("click", () => openModal(btn))
  );
  $$("[data-close-consult]").forEach((el) => el.addEventListener("click", closeModal));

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
  cPhone.addEventListener("input", () => {
    let d = cPhone.value.replace(/\D/g, "");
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
    cPhone.value = out;
  });

  /* чип-радио «тематика» — одна выбрана всегда? нет: может быть пусто */
  $$(".topic-chip input").forEach((input) => {
    input.addEventListener("change", () => {
      $$(".topic-chip").forEach((c) => c.classList.remove("is-picked"));
      if (input.checked) input.closest(".topic-chip").classList.add("is-picked");
    });
  });

  /* ошибки полей */
  const setError = (input, on) => {
    input.closest(".field").classList.toggle("is-error", on);
    if (on) input.addEventListener("input", () => setError(input, false), { once: true });
  };

  /* отправка → экран успеха (в реальном проекте — POST → Telegram Bot API) */
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const digits = cPhone.value.replace(/\D/g, "");
    const badName = cName.value.trim().length < 2;
    const badPhone = !(digits.length === 11 && digits.startsWith("7"));

    setError(cName, badName);
    setError(cPhone, badPhone);
    if (badName || badPhone) {
      (badName ? cName : cPhone).focus();
      return;
    }

    const topic = form.querySelector('input[name="topic"]:checked');
    const note = cNote.value.trim();

    $("#sumName").textContent = cName.value.trim();
    $("#sumPhone").textContent = cPhone.value;
    $("#sumTopic").textContent = topic ? topic.value : "консультация";
    $("#sumNote").textContent = note || "—";
    $("#sumNoteWrap").style.display = note ? "" : "none";
    $("#successCode").textContent = `SL-${1000 + Math.floor(Math.random() * 9000)}`;

    formView.hidden = true;
    successView.hidden = false;
    requestAnimationFrame(() => successView.classList.add("play"));
  });

  /* «Отправить ещё одну» — назад к форме */
  $("#resetConsult").addEventListener("click", () => {
    successView.hidden = true;
    successView.classList.remove("play");
    formView.hidden = false;
    cNote.value = "";
    setTimeout(() => cName.focus({ preventScroll: true }), 60);
  });

  /* ── пасхалка в консоли ── */
  console.log(
    "%cSIBERIA LEGAL ⚖\n%cпозиция — до суда · разбор дела за один рабочий день",
    "font:700 22px monospace;color:#c9a35c",
    "font:12px monospace;color:#9a7748"
  );
})();
