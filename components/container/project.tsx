"use client";

import React, { useEffect, useState } from "react";
import { BLUR_FADE_DELAY } from "@/lib/constant";
import BlurFade from "./blur-fade";
import { CardProject } from "@/components/card/cardProject";
import {
  ProjectModelFr,
  ProjectModelEn,
  featuredProjectIds,
  AboutProjectIds,
  type Model,
} from "@/model/ProjectModel";
import { useLocale, useTranslations } from "next-intl";
import { usePathname } from "next/navigation";
import { LinkButton } from "@/components/magicui/link-button";
import { useSafeMotion } from "@/hooks/useSafeMotion";
import { cn } from "@/lib/utils";
import { ProjectDetailModal } from "@/components/modal/project-detail-modal";
import { SectionHeading } from "@/components/container/section-heading";

export const Projects = () => {
  const t = useTranslations("Project");
  const path = usePathname();
  const local = useLocale();
  const [filter, setFilter] = useState("all");
  const [selectedProject, setSelectedProject] = useState<Model | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const safeMotion = useSafeMotion();
  const isProjectsPage = path === `/${local}/projects`;
  const projectCatalog = local === "fr" ? ProjectModelFr : ProjectModelEn;
  const isAboutPage = path === `/${local}/about`;
  const localProjects = isProjectsPage
    ? projectCatalog
    : isAboutPage ? 
    AboutProjectIds.map((id) => {
        const project = projectCatalog.find((item) => item.id === id);
        if (!project) {
          throw new Error(
            `Featured project ${id} is missing for locale "${local}".`,
          );
        }
        return project;
      }) :
    featuredProjectIds.map((id) => {
        const project = projectCatalog.find((item) => item.id === id);
        if (!project) {
          throw new Error(
            `Featured project ${id} is missing for locale "${local}".`,
          );
        }
        return project;
      });

  useEffect(() => {
    setFilter("all");
  }, [local, path]);

  const filters = [
    { key: "all", label: t("FilterAll") },
    { key: "website", label: t("FilterWebsite") },
    { key: "webapp", label: t("FilterWebApp") },
    { key: "aiapp", label: t("FilterAIApp") },
  ];

  const filterLabels: Record<string, string> = {
    website: t("FilterWebsite"),
    webapp: t("FilterWebApp"),
    aiapp: t("FilterAIApp"),
  };

  const filteredProjects =
    filter === "all"
      ? localProjects
      : localProjects.filter((project) => project.type === filterLabels[filter]);

  const handleOpenModal = (project: Model) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProject(null);
  };

  return (
    <section id="projects" className="w-full bg-background text-foreground">
      <div className="px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
        <BlurFade delay={BLUR_FADE_DELAY * 11} visibleByDefault={safeMotion}>
          <SectionHeading
            eyebrow="Project archive / 04"
            title={t("Checkout")}
            titleAs={isProjectsPage ? "h1" : "h2"}
            size="display"
            description={t("Description")}
            titleTestId="projects-checkout"
            descriptionTestId="projects-description"
            stats={[
              {
                label: "Projects",
                value: String(localProjects.length).padStart(2, "0"),
              },
            ]}
          />
        </BlurFade>

        {isProjectsPage && (
          <div className="mb-8 flex w-fit flex-wrap border-l border-t border-border">
            {filters.map((f) => (
              <button
                key={f.key}
                type="button"
                onClick={() => setFilter(f.key)}
                className={cn(
                  "border-b border-r border-border px-4 py-3 text-[10px] uppercase tracking-[0.16em] transition-colors",
                  filter === f.key
                    ? "bg-primary text-primary-foreground"
                    : "bg-card text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                {f.label}
              </button>
            ))}
          </div>
        )}

        <div className={cn("grid border-l border-t border-border", isAboutPage ? "md:grid-cols-2" : "md:grid-cols-2 xl:grid-cols-3")}>
          {filteredProjects.map((project, id) => (
            <BlurFade
              key={project.title}
              delay={BLUR_FADE_DELAY * 12 + id * 0.05}
              visibleByDefault={safeMotion}
            >
              <CardProject
                id={project.id ?? id}
                key={project.title}
                href={project.href}
                title={project.title}
                description={project.description}
                dates={project.date}
                tags={project.technology}
                image={project.img}
                link={project.link}
                project={project}
                onSelect={handleOpenModal}
                locale={local}
              />
            </BlurFade>
          ))}
        </div>

        <div className="max-w-lg py-6">
          {path !== `/${local}/projects` && (
            <LinkButton link={`/${local}/projects`} title={t("OtherProject")} />
          )}
        </div>
      </div>

      <ProjectDetailModal
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        locale={local}
      />
    </section>
  );
};
