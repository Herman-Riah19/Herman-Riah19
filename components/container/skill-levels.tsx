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
import { SectionHeading } from "@/components/container/section-heading";
import { useTranslations } from "next-intl";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";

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

  return (
    <section
      id="skill"
      className="w-full min-w-0 border-t border-border bg-background px-4 py-12 text-foreground sm:px-8 lg:px-12 lg:py-16"
    >
      <div className="mx-auto min-w-0">
        <SectionHeading
          eyebrow={`03 // ${t("eyebrow")}`}
          title={t("title")}
          description={t("description")}
          className="mb-8"
        />

        <Tabs defaultValue="languages" className="min-w-0">
          <TabsList
            aria-label={t("tabListLabel")}
            className="grid h-auto w-full grid-cols-2 gap-1 rounded-none border border-border bg-card/40 p-1 sm:grid-cols-3 xl:grid-cols-6"
          >
            {categoryIds.map((category) => (
              <TabsTrigger
                key={category}
                value={category}
                className="h-auto min-h-11 min-w-0 justify-between gap-2 rounded-none border border-transparent px-2 py-2 text-left text-[10px] leading-tight text-muted-foreground shadow-none transition-colors hover:bg-card hover:text-foreground focus-visible:ring-primary data-[state=active]:border-primary/40 data-[state=active]:bg-primary/[0.08] data-[state=active]:text-foreground data-[state=active]:shadow-none sm:px-3 sm:text-xs"
              >
                <span className="min-w-0 break-words">
                  {t(`tabs.${category}`)}
                </span>
                <Badge
                  variant="outline"
                  className="shrink-0 border-border bg-background/70 px-1.5 py-0.5 text-[9px] text-muted-foreground"
                >
                  {skillCategories[category].length}
                </Badge>
              </TabsTrigger>
            ))}
          </TabsList>

          {categoryIds.map((category) => (
            <TabsContent
              key={category}
              value={category}
              className="mt-5 min-w-0 focus-visible:ring-primary"
            >
              <p className="mb-4 max-w-3xl text-xs leading-6 text-muted-foreground sm:text-sm">
                {t(`categoryDescriptions.${category}`)}
              </p>

              <ul className="grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2">
                {skillCategories[category].map((skill) => {
                  const proficiency = t(`levels.${skill.level}`);
                  const name = skill.nameKey
                    ? t(`items.${skill.nameKey}`)
                    : skill.name;
                  const Icon = skill.icon;

                  return (
                    <li key={skill.name} className="min-w-0">
                      <Card className="h-full rounded-none border-border bg-card/50 shadow-none transition-colors hover:border-primary/40 hover:bg-card">
                        <CardContent className="p-4 sm:p-5">
                          <div className="flex min-w-0 items-center gap-3">
                            <span className="grid h-10 w-10 shrink-0 place-items-center border border-border bg-muted/40 p-2 sm:h-11 sm:w-11">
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
                              <div className="flex min-w-0 flex-wrap items-center justify-between gap-x-2 gap-y-1">
                                <h3 className="min-w-0 break-words text-sm font-semibold text-foreground">
                                  {name}
                                </h3>
                                <Badge
                                  variant="outline"
                                  className="shrink-0 border-primary/30 text-primary"
                                >
                                  {skill.level}/5 · {proficiency}
                                </Badge>
                              </div>
                              <Progress
                                value={skill.level * 20}
                                aria-label={t("levelLabel", { skill: name })}
                                aria-valuetext={t("levelValue", {
                                  level: skill.level,
                                  proficiency,
                                })}
                                className="mt-3 h-1.5 bg-muted"
                              />
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </li>
                  );
                })}
              </ul>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
