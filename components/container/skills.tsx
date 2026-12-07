"use client";

import React from "react";
import { useLocale } from "next-intl";
import BlurFade from "@/components/container/blur-fade";
import { BLUR_FADE_DELAY } from "@/lib/constant";
import { useSafeMotion } from "@/hooks/useSafeMotion";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/container/section-heading";
import {
  ScrollVelocityContainer,
  ScrollVelocityRow,
} from "@/registry/magicui/scroll-based-velocity";

export interface TechStackItem {
  name: string;
  slug: string;
  category: string;
  invertDark?: boolean;
}

export const STACK_AI: TechStackItem[] = [
  { name: "OpenCode", slug: "opencode", category: "Agentic IDE", invertDark: true },
  { name: "Claude Code", slug: "claude", category: "Agentic IDE" },
  { name: "Anthropic", slug: "anthropic", category: "LLM", invertDark: true },
  { name: "Hugging Face", slug: "huggingface", category: "Models" },
  { name: "LangChain", slug: "langchain", category: "RAG" },
  { name: "Ollama", slug: "ollama", category: "Local LLM", invertDark: true },
  { name: "PyTorch", slug: "pytorch", category: "Deep Learning" },
  { name: "TensorFlow", slug: "tensorflow", category: "Deep Learning" },
  { name: "scikit-learn", slug: "scikitlearn", category: "Machine Learning" },
  { name: "Pandas", slug: "pandas", category: "Data", invertDark: true },
  { name: "NumPy", slug: "numpy", category: "Data", invertDark: true },
  { name: "Jupyter", slug: "jupyter", category: "Notebooks" },
];

export const STACK_BACKEND: TechStackItem[] = [
  { name: "TypeScript", slug: "typescript", category: "Language" },
  { name: "Node.js", slug: "nodedotjs", category: "Runtime" },
  { name: "NestJS", slug: "nestjs", category: "Framework" },
  { name: "Ts.ED", slug: "nodedotjs", category: "Framework" },
  { name: "Python", slug: "python", category: "Language" },
  { name: "Flask", slug: "flask", category: "Framework", invertDark: true },
  { name: "Django", slug: "django", category: "Framework" },
  { name: "FastAPI", slug: "fastapi", category: "Framework" },
  { name: "Rust", slug: "rust", category: "Systems", invertDark: true },
  { name: "PostgreSQL", slug: "postgresql", category: "Database" },
  { name: "Redis", slug: "redis", category: "Cache" },
  { name: "MongoDB", slug: "mongodb", category: "Database" },
  { name: "Prisma", slug: "prisma", category: "ORM", invertDark: true },
  { name: "GraphQL", slug: "graphql", category: "API" },
  { name: "Docker", slug: "docker", category: "DevOps" },
];

export const STACK_FRONT_TOOLS: TechStackItem[] = [
  { name: "React", slug: "react", category: "Frontend" },
  { name: "Next.js", slug: "nextdotjs", category: "Framework", invertDark: true },
  { name: "Angular", slug: "angular", category: "Framework" },
  { name: "Tailwind CSS", slug: "tailwindcss", category: "Styling" },
  { name: "JavaScript", slug: "javascript", category: "Language" },
  { name: "Shadcn UI", slug: "shadcnui", category: "UI System", invertDark: true },
  { name: "Motion", slug: "framer", category: "Animation", invertDark: true },
  { name: "Three.js", slug: "threedotjs", category: "3D / WebGL", invertDark: true },
  { name: "Mapbox", slug: "mapbox", category: "Maps", invertDark: true },
  { name: "Git", slug: "git", category: "Version Control" },
  { name: "GitHub", slug: "github", category: "Collaboration", invertDark: true },
  { name: "Linux", slug: "linux", category: "OS", invertDark: true },
  { name: "Vercel", slug: "vercel", category: "Deployment", invertDark: true },
  { name: "Turborepo", slug: "turborepo", category: "Monorepo" },
  { name: "pnpm", slug: "pnpm", category: "Package Manager" },
  { name: "Figma", slug: "figma", category: "Design" },
  { name: "Notion", slug: "notion", category: "Docs", invertDark: true },
];

function TechCard({ item }: { item: TechStackItem }) {
  return (
    <div className="mx-3 inline-flex items-center gap-3.5 rounded-xl border border-border/80 bg-card/70 px-5 py-3.5 shadow-sm backdrop-blur-sm transition-all duration-300 select-none group hover:border-primary/50 hover:bg-card">
      <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border/50 bg-muted/40 p-2 transition-colors group-hover:border-primary/40 group-hover:bg-primary/5">
        <img
          src={`https://cdn.simpleicons.org/${item.slug}`}
          alt={item.name}
          width={24}
          height={24}
          loading="lazy"
          decoding="async"
          className={cn(
            "h-6 w-6 object-contain transition-transform duration-300 group-hover:scale-110",
            item.invertDark && "dark:invert"
          )}
        />
      </div>
      <div className="flex flex-col text-left">
        <span className="font-mono text-sm font-semibold tracking-tight text-foreground transition-colors group-hover:text-primary">
          {item.name}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
          {item.category}
        </span>
      </div>
    </div>
  );
}

const STACK_ROWS: {
  index: string;
  title: string;
  detail: string;
  items: TechStackItem[];
  direction: 1 | -1;
}[] = [
  {
    index: "01",
    title: "AI & agentic",
    detail: "Agents · RAG · local models",
    items: STACK_AI,
    direction: 1,
  },
  {
    index: "02",
    title: "Backend",
    detail: "APIs · data · systems",
    items: STACK_BACKEND,
    direction: -1,
  },
  {
    index: "03",
    title: "Frontend & tools",
    detail: "Interfaces · 3D · delivery",
    items: STACK_FRONT_TOOLS,
    direction: 1,
  },
];

export function ScrollBasedVelocityImagesDemo() {
  return (
    <div className="relative w-full overflow-hidden py-4">
      <ScrollVelocityContainer className="w-full">
        {STACK_ROWS.map((row) => (
          <div key={row.title} className="py-3">
            <div className="mb-2 flex items-center gap-3 px-2">
              <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-primary">
                {row.index} {"//"} {row.title}
              </span>
              <span className="h-px flex-1 bg-border" />
              <span className="hidden text-[10px] uppercase tracking-[0.18em] text-muted-foreground sm:inline">
                {row.detail}
              </span>
            </div>
            <div className="[mask-image:linear-gradient(to_right,transparent,black_7%,black_93%,transparent)]">
              <ScrollVelocityRow
                baseVelocity={5}
                direction={row.direction}
                className="py-2"
              >
                {row.items.map((tech, idx) => (
                  <TechCard key={`${row.title}-${tech.name}-${idx}`} item={tech} />
                ))}
              </ScrollVelocityRow>
            </div>
          </div>
        ))}
      </ScrollVelocityContainer>
    </div>
  );
}

export const Skills = () => {
  const locale = useLocale();
  const isFr = locale === "fr";
  const safeMotion = useSafeMotion();

  return (
    <section id="skill" className="w-full border-t border-border bg-background font-mono text-foreground">
      <div className="px-4 py-16 sm:px-8 lg:px-12 lg:py-20">
        <BlurFade delay={BLUR_FADE_DELAY * 3} visibleByDefault={safeMotion}>
          <SectionHeading
            eyebrow="02 // Stack & Skills"
            title={isFr ? "Compétences" : "Skills"}
            description={
              isFr
                ? "Trois bandes : IA agentique, backend, puis frontend et outils. TypeScript, Python et Rust au centre, avec des architectures scalables."
                : "Three tracks: agentic AI, backend, then frontend and tooling. TypeScript, Python and Rust at the core, with scalable architectures."
            }
            size="display"
            titleTestId="tech-title"
            className="mb-10"
          />
        </BlurFade>

        <ScrollBasedVelocityImagesDemo />
      </div>
    </section>
  );
};
