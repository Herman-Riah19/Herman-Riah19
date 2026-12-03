"use client";

import Image from "next/image";
import {
  Bot,
  Braces,
  Code2,
  Database,
  GitBranch,
  Layers,
  Network,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useRef, useState, type KeyboardEvent } from "react";

type SkillLevel = 1 | 2 | 3 | 4 | 5;
type SkillCategoryId =
  | "languages"
  | "agents"
  | "frameworks"
  | "methods"
  | "architecture"
  | "services";

interface SkillLevelItem {
  name: string;
  nameKey?: string;
  slug?: string;
  icon?: LucideIcon;
  preserveIconColor?: boolean;
  level: SkillLevel;
}

const skillCategories: Record<SkillCategoryId, SkillLevelItem[]> = {
  languages: [
    { name: "TypeScript", slug: "typescript", level: 5 },
    { name: "Python", slug: "python", level: 5 },
    { name: "Rust", slug: "rust", level: 3 },
    { name: "JavaScript", slug: "javascript", level: 4 },
    {
      name: "C++",
      slug: "cplusplus",
      preserveIconColor: true,
      level: 4,
    },
  ],
  agents: [
    { name: "OpenCode AI", nameKey: "openCode", icon: Bot, level: 5 },
    {
      name: "Claude Code",
      nameKey: "claudeCode",
      slug: "claude",
      preserveIconColor: true,
      level: 4,
    },
    { name: "RAG / LLM", nameKey: "rag", icon: Database, level: 5 },
    { name: "Embeddings", nameKey: "embeddings", icon: Layers, level: 5 },
    { name: "Data Analysis", nameKey: "dataAnalysis", icon: Braces, level: 5 },
    { name: "Web Scraping", nameKey: "webScraping", icon: Network, level: 5 },
  ],
  frameworks: [
    { name: "React", slug: "react", level: 4 },
    { name: "Next.js", slug: "nextdotjs", level: 4 },
    { name: "NestJS", slug: "nestjs", level: 4 },
    { name: "Flask", slug: "flask", level: 5 },
    { name: "Django", slug: "django", level: 4 },
    { name: "Tailwind CSS", slug: "tailwindcss", level: 4 },
  ],
  methods: [
    { name: "SOLID", nameKey: "solid", icon: ShieldCheck, level: 4 },
    { name: "TDD", nameKey: "tdd", icon: Code2, level: 4 },
    { name: "DDD", nameKey: "ddd", icon: Layers, level: 4 },
    { name: "Code review", nameKey: "codeReview", icon: GitBranch, level: 4 },
    { name: "Atomic Design", nameKey: "atomicDesign", icon: Layers, level: 3 },
  ],
  architecture: [
    { name: "Monorepos", nameKey: "monorepo", slug: "turborepo", level: 4 },
    {
      name: "Microservices",
      nameKey: "microservices",
      icon: Network,
      level: 5,
    },
    {
      name: "Spec Driven Development",
      nameKey: "specDriven",
      icon: GitBranch,
      level: 4,
    },
    {
      name: "REST / GraphQL",
      nameKey: "restGraphql",
      slug: "graphql",
      level: 4,
    },
    {
      name: "tRPC",
      nameKey: "trpc",
      icon: Braces,
      level: 4,
    },
  ],
  services: [
    { name: "PostgreSQL", slug: "postgresql", level: 4 },
    { name: "Docker", slug: "docker", level: 5 },
    { name: "GitLab CI/CD", nameKey: "gitlabCiCd", icon: GitBranch, level: 4 },
    { name: "API design", nameKey: "apiDesign", icon: Braces, level: 4 },
  ],
};

const categoryIds: SkillCategoryId[] = [
  "languages",
  "agents",
  "frameworks",
  "methods",
  "architecture",
  "services",
];

export function SkillLevels() {
  const t = useTranslations("SkillLevels");
  const [activeCategory, setActiveCategory] =
    useState<SkillCategoryId>("languages");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let nextIndex = index;

    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % categoryIds.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + categoryIds.length) % categoryIds.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = categoryIds.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    const nextCategory = categoryIds[nextIndex];
    if (!nextCategory) {
      return;
    }

    setActiveCategory(nextCategory);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <section
      id="skill-levels"
      className="w-full border-t border-border bg-background px-4 py-12 text-foreground sm:px-8 lg:px-12 lg:py-16"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 space-y-2">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
            03 // {t("eyebrow")}
          </p>
          <h2 className="font-serif text-3xl tracking-tight sm:text-4xl">
            {t("title")}
          </h2>
          <p className="max-w-2xl font-sans text-sm leading-relaxed text-muted-foreground">
            {t("description")}
          </p>
        </div>

        <div className="-mx-1 overflow-x-auto px-1 pb-1">
          <div
            aria-label={t("tabListLabel")}
            aria-orientation="horizontal"
            className="flex min-w-max gap-2"
            role="tablist"
          >
            {categoryIds.map((category, index) => {
              const isSelected = activeCategory === category;

              return (
                <button
                  key={category}
                  ref={(element) => {
                    tabRefs.current[index] = element;
                  }}
                  id={`skill-tab-${category}`}
                  aria-controls={`skill-panel-${category}`}
                  aria-selected={isSelected}
                  className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
                    isSelected
                      ? "border-primary/50 bg-primary/[0.08] text-foreground"
                      : "border-border bg-card/40 text-muted-foreground hover:bg-card hover:text-foreground"
                  }`}
                  onClick={() => setActiveCategory(category)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                  role="tab"
                  tabIndex={isSelected ? 0 : -1}
                  type="button"
                >
                  <span>{t(`tabs.${category}`)}</span>
                  <span className="rounded-full bg-background/70 px-1.5 py-0.5 font-mono text-[9px] text-muted-foreground">
                    {skillCategories[category].length}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {categoryIds.map((category) => (
          <div
            key={category}
            id={`skill-panel-${category}`}
            aria-labelledby={`skill-tab-${category}`}
            className="pt-5 focus-visible:outline-none"
            hidden={activeCategory !== category}
            role="tabpanel"
            tabIndex={0}
          >
            <p className="mb-4 font-sans text-xs leading-relaxed text-muted-foreground">
              {t(`categoryDescriptions.${category}`)}
            </p>

            <ul className="grid list-none grid-cols-1 gap-3 md:grid-cols-2">
              {skillCategories[category].map((skill) => {
                const proficiency = t(`levels.${skill.level}`);
                const level = `${skill.level}/5 · ${proficiency}`;
                const name = skill.nameKey
                  ? t(`items.${skill.nameKey}`)
                  : skill.name;
                const Icon = skill.icon;

                return (
                  <li
                    key={skill.name}
                    className="rounded-xl border border-border bg-card/60 p-4 transition-colors hover:border-primary/40 hover:bg-card"
                  >
                    <div className="flex items-center gap-3">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-border bg-muted/40 p-2.5">
                        {skill.slug ? (
                          <Image
                            src={`https://cdn.simpleicons.org/${skill.slug}`}
                            alt=""
                            aria-hidden="true"
                            width={24}
                            height={24}
                            loading="lazy"
                            decoding="async"
                            unoptimized
                            className={`h-full w-full object-contain ${
                              skill.preserveIconColor ? "" : "dark:invert"
                            }`}
                          />
                        ) : Icon ? (
                          <Icon
                            aria-hidden="true"
                            className="h-5 w-5 text-primary"
                          />
                        ) : null}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1">
                          <h3 className="truncate text-sm font-semibold text-foreground">
                            {name}
                          </h3>
                          <span className="text-xs font-medium text-primary">
                            {level}
                          </span>
                        </div>
                        <div
                          role="meter"
                          aria-label={t("levelLabel", { skill: name })}
                          aria-valuemin={1}
                          aria-valuemax={5}
                          aria-valuenow={skill.level}
                          aria-valuetext={t("levelValue", {
                            level: skill.level,
                            proficiency,
                          })}
                          className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted"
                        >
                          <span
                            aria-hidden="true"
                            className="block h-full rounded-full bg-primary"
                            style={{ width: `${skill.level * 20}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
