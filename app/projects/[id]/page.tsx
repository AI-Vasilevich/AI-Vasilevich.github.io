"use client";

// Страница отдельного кейса: полноценный лендинг с задачей, решением,
// метриками, стек технологий и миниатюрой сайта. Оболочка — общие
// утилиты цветовой реформы (btn-cta, chrome-метки); сам кейс — своя палитра.

import { useParams, useRouter } from "next/navigation";
import { gsap } from "@/lib/gsap";
import { PROJECTS, type Project } from "@/data/projects";
import { SERVICES } from "@/data/services";
import { CONTACTS } from "@/config/contacts";
import {
  CASE_ORIGIN_KEY,
  CASE_RETURN_SCROLL_KEY,
  SKIP_HOME_PRELOADER_KEY,
} from "@/lib/case-navigation";
import ProjectMiniature from "@/components/ProjectMiniature";
import Magnetic from "@/components/Magnetic";

export default function ProjectPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const project = PROJECTS.find((p) => p.id === params.id);

  if (!project) {
    return (
      <section className="min-h-screen flex items-center justify-center container-x px-5 sm:px-8">
        <p className="font-mono text-xl text-white/40">Кейс не найден</p>
      </section>
    );
  }

  const service = SERVICES.find((s) => s.id === project.serviceId);

  const backToWorks = () => {
    const cameFromPortfolio =
      sessionStorage.getItem(CASE_ORIGIN_KEY) === "1" &&
      sessionStorage.getItem(CASE_RETURN_SCROLL_KEY) !== null;
    sessionStorage.setItem(SKIP_HOME_PRELOADER_KEY, "1");
    if (cameFromPortfolio) {
      sessionStorage.removeItem(CASE_ORIGIN_KEY);
      // Возврат по истории: главная восстановит точную позицию скролла.
      router.back();
    } else {
      // Прямой заход на кейс: истории с главной нет, ведём к секции.
      sessionStorage.removeItem(CASE_ORIGIN_KEY);
      sessionStorage.removeItem(CASE_RETURN_SCROLL_KEY);
      router.push("/#portfolio");
    }
  };

  return (
    <section className="scroll-mt-24 py-28 md:py-40 container-x px-5 sm:px-8 lg:px-10">
      {/* Заголовок кейса */}
      <div className="mb-16 flex items-end justify-between gap-6 md:flex-row md:items-start">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] sm:text-xs font-medium tracking-[0.35em] text-chrome">
            04 / КЕЙСЫ
          </p>
          <h1 className="mt-2 font-display text-[clamp(2.2rem,6vw,4rem)] font-black uppercase leading-[1.05] text-white">
            {project.title}
          </h1>
          <div className="mt-3 flex flex-wrap gap-3">
            <span className="font-mono text-[10px] tracking-[0.2em] text-white/60">
              {project.client}
            </span>
            <span className="font-mono text-[10px] tracking-[0.2em] text-white/60">
              {project.year} · {service?.title.toUpperCase()}
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <Magnetic strength={0.25}>
            <a
              href={CONTACTS.telegram.url}
              target="_blank"
              rel="noreferrer"
              className="btn-cta"
            >
              ОБСУДИТЬ ПРОЕКТ <span aria-hidden>→</span>
            </a>
          </Magnetic>
          <Magnetic strength={0.2}>
            <button type="button" onClick={backToWorks} className="btn-ghost">
              ВЕРНУТЬСЯ К КЕЙСАМ
            </button>
          </Magnetic>
        </div>
      </div>

      {/* Живое демо в рамке браузера — либо CSS-миниатюра сцены */}
      {project.demoUrl ? (
        <div className="mt-12 overflow-hidden rounded-3xl border border-white/10 bg-[#0d0d0f] shadow-2xl">
          {/* Хром окна браузера (на мобиле компактнее, чтобы окну доставалось больше места) */}
          <div className="flex items-center gap-3 border-b border-white/10 bg-black/40 px-3 py-2.5 sm:gap-4 sm:px-5 sm:py-3">
            <span className="flex shrink-0 gap-1.5" aria-hidden>
              <i className="block h-3 w-3 rounded-full bg-[#ff5f57]" />
              <i className="block h-3 w-3 rounded-full bg-[#febc2e]" />
              <i className="block h-3 w-3 rounded-full bg-[#28c840]" />
            </span>
            {/* Декоративная адресная строка: демо открывается только в окне кейса */}
            <span className="mx-auto truncate rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[10px] tracking-[0.16em] text-white/40 sm:px-4">
              {project.demoLabel ?? project.id}
            </span>
            {/* распорка для центровки адреса между точками-кнопками */}
            <span className="w-4 shrink-0 sm:w-12" aria-hidden />
          </div>
          {/* Само демо — работающий сайт, не скриншот.
              На мобильных окно портретное: сайт кофейни там отдаёт свой
              мобильный layout, и кегль остаётся читаемым. */}
          <div
            className="relative aspect-[10/13] sm:aspect-[16/10]"
            style={{ backgroundColor: project.demoBg ?? "#0d0d0f" }}
          >
            <iframe
              src={project.demoUrl}
              title={`Живое демо сайта ${project.title}`}
              loading="lazy"
              className="absolute inset-0 h-full w-full border-0"
            />
          </div>
        </div>
      ) : (
        <div className="mt-12 relative aspect-video overflow-hidden rounded-3xl border border-white/10 bg-black/40 shadow-2xl">
          <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.02]">
            <ProjectMiniature id={project.id} accentIndex={project.accentIndex} />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
          <div className="absolute bottom-5 left-5 font-mono text-[9px] tracking-[0.25em] text-chrome/80 uppercase">
            {service?.title.toUpperCase()}
          </div>
        </div>
      )}

      {/* Метрики */}
      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {(project.metrics ?? []).map((m) => (
          <div
            key={m.label}
            className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 shadow-xl"
          >
            <p className="font-mono text-[10px] sm:text-xs font-medium tracking-[0.3em] text-chrome/75 uppercase">
              {m.label}
            </p>
            <p className="mt-1 font-display text-[clamp(1.8rem,4vw,3rem)] font-black text-white">
              {m.value}
            </p>
          </div>
        ))}
      </div>

      {/* Стек технологий */}
      <div className="mt-16 border-t border-white/10 pt-10">
        <p className="font-mono text-[11px] font-medium tracking-[0.35em] text-chrome/75">
          Стек технологий
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {(project.stack ?? []).map((t) => (
            <span
              key={t}
              className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[10px] tracking-[0.15em] text-white/60 hover:border-white/40 transition-colors"
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Полное описание кейса: задача → решение */}
      <div className="mt-20 space-y-8 max-w-3xl text-white/60">
        <h2 className="font-display text-[clamp(1.4rem,3vw,2rem)] font-black uppercase text-white">
          Задача и решение
        </h2>
        {project.fullDescription?.split("\n\n").map((para, i) => (
          <p key={i} className="mt-2 text-sm sm:text-base leading-relaxed">
            {para}
          </p>
        ))}
      </div>

      {/* Итог */}
      <div className="mt-20 rounded-2xl border border-white/15 bg-white/[0.03] p-10 lg:p-14 shadow-xl">
        <p className="font-mono text-[11px] font-medium tracking-[0.3em] text-chrome/75 uppercase">
          Итог
        </p>
        <h2 className="mt-2 font-display text-[clamp(1.8rem,4vw,2.5rem)] font-black text-white">
          {project.result}
        </h2>
      </div>

      {/* Теги проекта */}
      <div className="mt-20 flex flex-wrap gap-2">
        {project.tags.map((t) => (
          <span
            key={t}
            className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[10px] tracking-[0.15em] text-white/50"
          >
            {t}
          </span>
        ))}
      </div>
    </section>
  );
}
