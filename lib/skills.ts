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

export type SkillLevel = 1 | 2 | 3 | 4 | 5;

export type SkillCategoryId =
  | "languages"
  | "agents"
  | "frameworks"
  | "methods"
  | "architecture"
  | "services";

export interface SkillLevelItem {
  name: string;
  nameKey?: string;
  slug?: string;
  icon?: LucideIcon;
  preserveIconColor?: boolean;
  level: SkillLevel;
}

export const skillCategories: Record<SkillCategoryId, SkillLevelItem[]> = {
  languages: [
    { name: "TypeScript", slug: "typescript", level: 5 },
    { name: "Python", slug: "python", level: 5 },
    { name: "Rust", slug: "rust", level: 3 },
    { name: "JavaScript", slug: "javascript", level: 4 },
    { name: "PHP", slug: "php", level: 4 },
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

export const skillCategoryIds: SkillCategoryId[] = [
  "languages",
  "agents",
  "frameworks",
  "methods",
  "architecture",
  "services",
];

const pickSkill = (category: SkillCategoryId, name: string): SkillLevelItem => {
  const skill = skillCategories[category].find((item) => item.name === name);
  if (!skill) {
    throw new Error(`Unknown skill "${name}" in category "${category}"`);
  }
  return skill;
};

/** Curated skills surfaced in the home page About block. */
export const homeSkillHighlights: SkillLevelItem[] = [
  pickSkill("languages", "TypeScript"),
  pickSkill("languages", "Python"),
  pickSkill("languages", "Rust"),
  pickSkill("agents", "OpenCode AI"),
  pickSkill("frameworks", "NestJS"),
  pickSkill("services", "Docker"),
];
