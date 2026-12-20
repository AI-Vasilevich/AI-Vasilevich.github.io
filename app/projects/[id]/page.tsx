// Серверная страница кейса: перечисляет все 12 проектов для статического
// экспорта (output: "export") и отдаёт готовый HTML. UI — в ProjectCaseView.

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PROJECTS } from "@/data/projects";
import ProjectCaseView from "./ProjectCaseView";

// Никаких путей сверх generateStaticParams: неизвестный slug → 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ id: project.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const project = PROJECTS.find((p) => p.id === id);
  if (!project) return {};

  return {
    title: `${project.title} · кейс`,
    description: project.summary,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = PROJECTS.find((p) => p.id === id);

  if (!project) notFound();

  return <ProjectCaseView project={project} />;
}
