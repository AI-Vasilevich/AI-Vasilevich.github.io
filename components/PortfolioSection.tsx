"use client";

// 04 / КЕЙСЫ — 18 карточек по 5 услугам. «Сайты под ключ» — живые
// CSS-миниатюры сайтов (ProjectMiniature), остальные — генеративные
// градиенты (никаких рандомных фото). При наведении курсор превращается
// в превью-карточку, клик открывает модалку кейса.

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { motion } from "framer-motion";
import { gsap } from "@/lib/gsap";
import { useRouter } from "next/navigation";
import { usePointerFine } from "@/lib/hooks";
import { gradientBg } from "@/lib/gradients";
import { SERVICES } from "@/data/services";
import { PROJECTS, type Project } from "@/data/projects";
import ModalShell from "./ModalShell";
import Magnetic from "./Magnetic";
import ProjectMiniature, { hasMiniature } from "./ProjectMiniature";
import { CONTACTS } from "@/config/contacts";
import {
  CASE_ORIGIN_KEY,
  CASE_RETURN_SCROLL_KEY,
  SKIP_HOME_PRELOADER_KEY,
} from "@/lib/case-navigation";

interface PreviewData {
  title: string;
  service: string;
  accentIndex: number;
}

export default function PortfolioSection() {
  const [openProject, setOpenProject] = useState<Project | null>(null);
  const [preview, setPreview] = useState<PreviewData | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const hasPreviewRef = useRef(false);
  const lastPos = useRef({ x: 0, y: 0 });
  const fine = usePointerFine();

  // Скролл-обработчику нужно знать, показано ли превью, без лишних ре-рендеров.
  useEffect(() => {
    hasPreviewRef.current = preview !== null;
  }, [preview]);

  // Живая позиция превью + пересчёт «что под курсором» при скролле.
  // Скролл под неподвижной мышью не порождает mouseenter/leave — делаем это вручную.
  useEffect(() => {
    if (!fine) return;
    const el = previewRef.current;

    const show = (project: Project | undefined) => {
      if (!project) {
        if (!hasPreviewRef.current) return;
        hasPreviewRef.current = false;
        setPreview(null);
        return;
      }
      const serviceTitle = SERVICES.find((s) => s.id === project.serviceId)?.title ?? "";
      hasPreviewRef.current = true;
      setPreview((prev) =>
        prev && prev.title === project.title
          ? prev
          : { title: project.title, service: serviceTitle, accentIndex: project.accentIndex }
      );
    };

    // Один быстрый твин на ось: не создаём новый tween на каждое движение мыши.
    const moveX = el ? gsap.quickTo(el, "x", { duration: 0.32, ease: "power3.out" }) : null;
    const moveY = el ? gsap.quickTo(el, "y", { duration: 0.32, ease: "power3.out" }) : null;

    const onMove = (e: MouseEvent) => {
      lastPos.current = { x: e.clientX, y: e.clientY };
      moveX?.(e.clientX);
      moveY?.(e.clientY);
    };

    const resolveUnderCursor = () => {
      const { x, y } = lastPos.current;
      if (x === 0 && y === 0) return;
      const hit = document.elementFromPoint(x, y);
      const card = hit?.closest("[data-project-card]") as HTMLElement | null;
      const id = card?.dataset.projectId;
      show(id ? PROJECTS.find((p) => p.id === id) : undefined);
    };

    // Скролл-событий может быть больше кадров. Пересчитываем не чаще кадра
    // и только когда превью реально показано (иначе elementFromPoint не нужен).
    let scrollRaf = 0;
    const onScroll = () => {
      if (!hasPreviewRef.current || scrollRaf) return;
      scrollRaf = requestAnimationFrame(() => {
        scrollRaf = 0;
        resolveUnderCursor();
      });
    };
    const onHide = () => show(undefined);

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.documentElement.addEventListener("mouseleave", onHide);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("scroll", onScroll);
      document.documentElement.removeEventListener("mouseleave", onHide);
      if (scrollRaf) cancelAnimationFrame(scrollRaf);
    };
  }, [fine]);

  return (
    <section id="portfolio" className="scroll-mt-24 py-28 md:py-40" onMouseLeave={() => setPreview(null)}>
      <div className="container-x">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6 md:pr-24">
          <div>
            <p className="section-label mb-6">04 / КЕЙСЫ</p>
            <h2 className="font-display text-[clamp(1.9rem,5.2vw,4rem)] font-black uppercase leading-[1.02] text-white">
              Примеры <span className="text-gradient-chrome">решений</span>
            </h2>
          </div>
          <span className="font-mono text-[10px] tracking-[0.25em] text-white/30">
            {PROJECTS.length} ПРОЕКТОВ · НАВЕДИ КУРСОР
          </span>
        </div>

        {/* Группы по услугам */}
        {SERVICES.map((s, i) => {
          const projects = PROJECTS.filter((p) => p.serviceId === s.id);
          return (
            <div key={s.id} id={`portfolio-${s.id}`} className="mb-14 scroll-mt-28">
              <div className="mb-6 flex items-end justify-between gap-4 border-t border-white/10 pt-6">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.3em] text-chrome/75">
                    04.{i + 1} / {s.title.toUpperCase()}
                  </p>
                  <h3 className="mt-2 font-display text-lg font-extrabold uppercase text-white md:text-2xl">
                    {s.title}
                  </h3>
                </div>
                <span className="shrink-0 font-mono text-[10px] text-white/30">
                  {String(projects.length).padStart(2, "0")} ШТ.
                </span>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {projects.map((p, j) => (
                  <ProjectCard
                    key={p.id}
                    project={p}
                    serviceTitle={s.title}
                    delay={j * 0.06}
                    onOpen={() => {
                      setOpenProject(p);
                      setPreview(null);
                    }}
                    onHover={() => fine && setPreview({ title: p.title, service: s.title, accentIndex: p.accentIndex })}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Живое превью под курсором */}
      <div ref={previewRef} className="pointer-events-none fixed left-0 top-0 z-[75] hidden lg:block">
        <motion.div
          animate={{ opacity: preview ? 1 : 0, scale: preview ? 1 : 0.72 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
        >
          {preview && (
            <div
              className="flex aspect-[16/10] w-60 -translate-x-1/2 -translate-y-1/2 rotate-3 flex-col justify-between rounded-xl border border-white/25 p-4 cta-glow"
              style={{ backgroundImage: gradientBg(preview.accentIndex) } as CSSProperties}
            >
              <p className="font-mono text-[8px] tracking-[0.3em] text-white/70">{preview.service.toUpperCase()}</p>
              <p className="font-display text-sm font-extrabold uppercase leading-tight text-white">
                {preview.title}
              </p>
            </div>
          )}
        </motion.div>
      </div>

      {/* Модалка кейса */}
      <ProjectModal project={openProject} onClose={() => setOpenProject(null)} />
    </section>
  );
}

/* ───────────────────────── Карточка кейса ───────────────────────── */

function ProjectCard({
  project,
  serviceTitle,
  delay,
  onOpen,
  onHover,
}: {
  project: Project;
  serviceTitle: string;
  delay: number;
  onOpen: () => void;
  onHover: () => void;
}) {
  const letter = project.title.charAt(0).toUpperCase();
  const isMini = hasMiniature(project.id);
  const router = useRouter();

  return (
    <motion.article
      id={`project-${project.id}`}
      className="scroll-mt-28"
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      <button
        onClick={() => {
          if (isMini) {
            // Возврат с кейса должен восстановить это место и не запускать
            // прелоадер главной заново.
            sessionStorage.setItem(CASE_ORIGIN_KEY, "1");
            sessionStorage.setItem(SKIP_HOME_PRELOADER_KEY, "1");
            sessionStorage.setItem(CASE_RETURN_SCROLL_KEY, String(Math.round(window.scrollY)));
            router.push(`/projects/${project.id}`);
            return;
          }
          onOpen();
        }}
        onMouseEnter={onHover}
        data-project-card
        data-project-id={project.id}
        className="group block w-full text-left"
        aria-label={`Открыть кейс ${project.title}`}
      >
        {/* Миниатюра-сцена (Сайты под ключ) или генеративный градиент */}
        <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/10 transition-colors duration-300 group-hover:border-white/40">
          <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:will-change-transform group-hover:scale-[1.07]">
            <ProjectMiniature id={project.id} accentIndex={project.accentIndex} />
          </div>
          {!isMini && (
            <div
              className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-50"
              style={{ backgroundImage: gradientBg((project.accentIndex + 4) % 8) }}
            />
          )}
          {/* Затемнение: у миниатюр — мягче, чтобы мелкий текст сайтов читался */}
          <div
            className={`absolute inset-0 bg-gradient-to-t ${
              isMini ? "from-black/65 via-black/10 to-transparent" : "from-black/50 via-transparent to-black/20"
            }`}
          />

          {/* Гигантская буква-водяной знак — только у карточек без миниатюры */}
          {!isMini && (
            <span
              aria-hidden
              className="absolute -right-3 -top-8 select-none font-display text-[6.5rem] font-black leading-none text-white/10 transition-transform duration-500 group-hover:scale-110"
            >
              {letter}
            </span>
          )}

          {/* Название */}
          <div className="absolute bottom-4 left-4 right-16">
            <p className="font-mono text-[9px] tracking-[0.25em] text-chrome/80">{serviceTitle.toUpperCase()}</p>
            <h4 className="mt-1 font-display text-base font-extrabold uppercase text-white md:text-lg">
              {project.title}
            </h4>
          </div>

          {/* Появляющаяся кнопка */}
          <span
            aria-hidden
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 scale-90 rounded-full bg-white px-5 py-2.5 font-mono text-[11px] font-bold tracking-[0.15em] text-ink opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100"
          >
            СМОТРЕТЬ КЕЙС ↗
          </span>
        </div>

        {/* Описание и теги */}
        <p className="mt-3 line-clamp-2 min-h-[2.6em] text-[13px] leading-relaxed text-white/55">{project.summary}</p>
        <ul className="mt-2.5 flex flex-wrap gap-1.5">
          {project.tags.map((t) => (
            <li key={t} className="tag-chip !px-2.5 !text-[9px]">
              {t}
            </li>
          ))}
        </ul>
      </button>
    </motion.article>
  );
}

/* ───────────────────────── Модалка кейса ───────────────────────── */

function ProjectModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const service = project ? SERVICES.find((s) => s.id === project.serviceId) : null;
  const letter = project ? project.title.charAt(0).toUpperCase() : "?";

  return (
    <ModalShell open={project !== null} onClose={onClose} label={project ? project.title : "Кейс"}>
      {project && (
        <div>
          {/* Шапка: миниатюра-сцена или прежний градиент */}
          <div className="relative mb-8 aspect-[16/7] overflow-hidden rounded-xl border border-white/10">
            <ProjectMiniature id={project.id} accentIndex={project.accentIndex} />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            {!hasMiniature(project.id) && (
              <span
                aria-hidden
                className="absolute -right-2 -top-6 font-display text-[5rem] font-black leading-none text-white/15"
              >
                {letter}
              </span>
            )}
            <p className="absolute bottom-3 left-4 font-mono text-[9px] tracking-[0.3em] text-chrome/80">
              {service ? service.title.toUpperCase() : ""}
            </p>
          </div>

          <h3 className="font-display text-2xl font-black uppercase text-white md:text-3xl">{project.title}</h3>
          <p className="mt-4 text-sm leading-relaxed text-white/65 sm:text-base">{project.summary}</p>

          <ul className="mt-6 flex flex-wrap gap-2">
            {project.tags.map((t) => (
              <li key={t} className="tag-chip">
                {t}
              </li>
            ))}
          </ul>

          <div className="mt-8 border-t border-white/10 pt-6">
            <Magnetic strength={0.25}>
              <a href={CONTACTS.telegram.url} target="_blank" rel="noreferrer" className="btn-cta">
                ОБСУДИТЬ ПОХОЖИЙ ПРОЕКТ <span aria-hidden>→</span>
              </a>
            </Magnetic>
            <p className="mt-4 font-mono text-[10px] tracking-[0.2em] text-white/30">
              КОНКРЕТНЫЙ КЕЙС ТВОЕГО РОДА — ЭТО ЗАДАЧА, КОТОРУЮ МЫ ЕЩЁ НЕ ПОЙМАЛИ
            </p>
          </div>
        </div>
      )}
    </ModalShell>
  );
}
