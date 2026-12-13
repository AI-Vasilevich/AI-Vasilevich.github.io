"use client";

// 03 / УСЛУГИ — 5 больших интерактивных карточек (tilt при наведении)
// + модалка со списком кейсов по услуге.

import { useRef, useState, type MouseEvent as FMMouseEvent } from "react";
import { motion } from "framer-motion";
import { gsap } from "@/lib/gsap";
import { usePointerFine } from "@/lib/hooks";
import { SERVICES, type Service, type ServiceId } from "@/data/services";
import { PROJECTS } from "@/data/projects";
import Magnetic from "./Magnetic";
import ModalShell from "./ModalShell";
import { useSite } from "./site-context";
import { CONTACTS } from "@/config/contacts";

export default function ServicesSection() {
  const [openService, setOpenService] = useState<ServiceId | null>(null);

  return (
    <section id="services" className="relative scroll-mt-24 py-28 md:py-40">
      <div className="container-x">
        <div className="mb-16 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="section-label mb-6">03 / УСЛУГИ</p>
            <h2 className="max-w-3xl font-display text-[clamp(1.9rem,5.2vw,4rem)] font-black uppercase leading-[1.02] text-white">
              Что я могу <span className="text-gradient-chrome">собрать для тебя</span>
            </h2>
          </div>
          <p className="max-w-xs font-mono text-[11px] leading-relaxed tracking-[0.15em] text-white/40">
            КЛИКНИ ПО КАРТОЧКЕ — РАСКРОЮТСЯ КЕЙСЫ ПО ЭТОЙ УСЛУГЕ
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {SERVICES.map((s, i) => (
            <ServiceCard key={s.id} service={s} i={i} onOpen={() => setOpenService(s.id)} />
          ))}

          {/* Пятая карточка-CTA */}
          <motion.a
            href={CONTACTS.telegram.url}
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="group relative col-span-1 flex min-h-[280px] flex-col justify-between overflow-hidden rounded-2xl border border-white/40 bg-white p-8 text-inkwell cta-glow transition-colors duration-300 hover:border-white md:col-span-2 lg:col-span-4"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-inkwell/50">05</span>
              <span aria-hidden className="font-mono text-4xl text-inkwell transition-transform duration-300 group-hover:rotate-45 md:text-5xl">
                ↗
              </span>
            </div>
            <div>
              <h3 className="font-display text-xl font-extrabold uppercase text-inkwell md:text-2xl">
                Есть своя задача?
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-inkwell/60">
                Не нашёл свою услугу? Опиши задачу в двух словах — отвечу в течение дня, что, как и почём.
              </p>
              <p className="mt-5 font-mono text-xs tracking-[0.2em] text-inkwell">{CONTACTS.telegram.handle} →</p>
            </div>
          </motion.a>
        </div>
      </div>

      {/* Модалка услуги */}
      <ServiceModal serviceId={openService} onClose={() => setOpenService(null)} />
    </section>
  );
}

/* ───────────────────────── Карточка услуги ───────────────────────── */

function ServiceCard({ service, i, onOpen }: { service: Service; i: number; onOpen: () => void }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const fine = usePointerFine();

  const onMove = (e: FMMouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el || !fine) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    gsap.to(el, {
      rotateY: px * 7,
      rotateX: -py * 7,
      transformPerspective: 950,
      duration: 0.5,
      ease: "power2.out",
      overwrite: "auto",
    });
  };
  const onLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    gsap.to(el, { rotateX: 0, rotateY: 0, duration: 0.8, ease: "power3.out", overwrite: "auto" });
  };

  const projectsCount = PROJECTS.filter((p) => p.serviceId === service.id).length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="md:col-span-1 lg:col-span-2"
    >
      <div
        ref={cardRef}
        role="button"
        tabIndex={0}
        onClick={onOpen}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onOpen();
          }
        }}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        className="group relative flex h-full min-h-[300px] w-full cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-8 transition-colors duration-300 hover:border-white/35 hover:will-change-transform"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Свечение при наведении */}
        <div
          aria-hidden
          className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            backgroundImage: "radial-gradient(80% 60% at 70% 10%, rgba(255,255,255,0.06) 0%, transparent 60%)",
          }}
        />

        <div className="relative flex items-start justify-between">
          <span className="font-mono text-xs text-chrome/80">{service.index}</span>
          <span
            aria-hidden
            className="font-mono text-4xl text-chrome/70 transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110 md:text-5xl"
          >
            {service.glyph}
          </span>
        </div>

        <div className="relative">
          <h3 className="font-display text-lg font-extrabold uppercase leading-tight text-white md:text-xl">
            {service.title}
          </h3>
          <p className="mt-2 font-mono text-[10px] tracking-[0.25em] text-white/35">{service.tagline.toUpperCase()}</p>

          <ul className="mt-5 flex flex-wrap gap-2">
            {service.features.slice(0, 3).map((f) => (
              <li key={f} className="tag-chip">
                {f}
              </li>
            ))}
          </ul>

          <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
            <span className="font-mono text-[11px] tracking-[0.2em] text-white/60 transition-colors group-hover:text-white">
              ПОДРОБНЕЕ →
            </span>
            <span className="font-mono text-[10px] text-white/30">{projectsCount} КЕЙС{projectsCount === 1 ? "" : "А"}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ───────────────────────── Модалка услуги ───────────────────────── */

function ServiceModal({ serviceId, onClose }: { serviceId: ServiceId | null; onClose: () => void }) {
  const { scrollTo } = useSite();
  const service = SERVICES.find((s) => s.id === serviceId) ?? null;
  const projects = service ? PROJECTS.filter((p) => p.serviceId === service.id) : [];

  const jumpTo = (id: string) => {
    onClose();
    // Откладываем, чтобы модалка успела закнуться и модал не снял скролл-лок
    window.setTimeout(() => scrollTo(`#project-${id}`), 120);
  };

  return (
    <ModalShell open={service !== null} onClose={onClose} label={service ? service.title : "Услуга"}>
      {service && (
        <div>
          <div className="flex items-center justify-between gap-4 pr-12">
            <span className="font-mono text-xs text-chrome/80">{service.index}</span>
            <span aria-hidden className="font-mono text-4xl text-chrome/70">
              {service.glyph}
            </span>
          </div>

          <h3 className="mt-6 font-display text-2xl font-black uppercase text-white md:text-3xl">
            {service.title}
          </h3>
          <p className="mt-4 text-sm leading-relaxed text-white/60 sm:text-base">{service.description}</p>

          <ul className="mt-6 flex flex-wrap gap-2">
            {service.features.map((f) => (
              <li key={f} className="tag-chip">
                {f}
              </li>
            ))}
          </ul>

          <p className="mt-10 border-t border-white/10 pt-6 font-mono text-[10px] tracking-[0.3em] text-white/35">
            КЕЙСЫ ПО ЭТОЙ УСЛУГЕ
          </p>
          <ul className="mt-4 space-y-2">
            {projects.map((p) => (
              <li key={p.id}>
                <button
                  onClick={() => jumpTo(p.id)}
                  className="group flex w-full items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.02] px-5 py-4 text-left transition-colors hover:border-white/40"
                >
                  <span className="font-display text-sm font-bold uppercase text-white/80 transition-colors group-hover:text-white">
                    {p.title}
                  </span>
                  <span aria-hidden className="font-mono text-chrome/80 opacity-0 transition-opacity group-hover:opacity-100">
                    ↗
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </ModalShell>
  );
}
