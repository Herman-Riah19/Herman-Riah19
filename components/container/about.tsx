"use client";

import { BLUR_FADE_DELAY } from "@/lib/constant";
import BlurFade from "@/components/container/blur-fade";
import { useLocale, useTranslations } from "next-intl";
import Markdown from "react-markdown";
import { useSafeMotion } from "@/hooks/useSafeMotion";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { ArrowRight, BrainCircuit, Code2, Network } from "lucide-react";
import { SectionHeading } from "@/components/container/section-heading";
import { SkillCard } from "@/components/card/skill-card";
import { homeSkillHighlights } from "@/lib/skills";

export const About = () => {
  const t = useTranslations("Welcome");
  const safeMotion = useSafeMotion();
  const page = usePathname();
  const local = useLocale();
  const isHomePage = page === `/${local}`;
  const focusAreas = [
    { label: t("FocusWeb"), icon: Code2 },
    { label: t("FocusAI"), icon: BrainCircuit },
    { label: t("FocusArchitecture"), icon: Network },
  ];

  return (
    <section
      id="about"
      className="relative isolate w-full min-w-0 max-w-full overflow-hidden px-5 py-10 font-mono text-zinc-300 sm:px-8 sm:py-12 lg:px-12"
    >
      <div
        className={cn(
          "relative z-10 mx-auto w-full max-w-6xl items-center",
          isHomePage
            ? "grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12"
            : "flex max-w-4xl flex-col gap-7",
        )}
      >
        {isHomePage && (
          <BlurFade
            delay={BLUR_FADE_DELAY * 2}
            visibleByDefault={safeMotion}
            className="lg:col-span-5 w-full"
          >
            <div className="group relative mx-auto aspect-[4/5] w-full max-w-md border border-zinc-700/80 bg-black/40 p-2 lg:max-w-none">
              <span className="absolute -left-px -top-px z-10 h-4 w-4 border-l-2 border-t-2 border-primary/80" />
              <span className="absolute -right-px -top-px z-10 h-4 w-4 border-r-2 border-t-2 border-primary/80" />
              <span className="absolute -bottom-px -left-px z-10 h-4 w-4 border-b-2 border-l-2 border-primary/80" />
              <span className="absolute -bottom-px -right-px z-10 h-4 w-4 border-b-2 border-r-2 border-primary/80" />

              <div className="relative h-full w-full overflow-hidden grayscale contrast-[1.1] transition-all duration-500 group-hover:grayscale-0">
                <Image
                  src="/assets/image/profile.png"
                  alt={t("AboutTitle")}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-center"
                  priority
                />
              </div>
            </div>
          </BlurFade>
        )}

        <div
          className={cn(
            "flex min-w-0 flex-col justify-center space-y-5",
            isHomePage && "lg:col-span-7",
          )}
        >
          <BlurFade delay={BLUR_FADE_DELAY * 4} visibleByDefault={safeMotion}>
            <SectionHeading
              eyebrow="05 // THE MAKER"
              title={t("AboutTitle")}
              titleAs="h2"
              size="display"
              titleTestId="about-title"
              className="mb-0 border-zinc-800"
            />
          </BlurFade>

          <BlurFade delay={BLUR_FADE_DELAY * 6} visibleByDefault={safeMotion}>
            <div data-testid="about-content" className="min-w-0 pt-1">
              <Markdown
                className="max-w-2xl space-y-3 break-words font-sans text-sm leading-7 text-zinc-400 sm:text-base"
                components={{
                  p: ({ children }) => (
                    <p className="mb-3 last:mb-0">{children}</p>
                  ),
                }}
              >
                {t("About")}
              </Markdown>
            </div>
          </BlurFade>

          <div className="flex flex-wrap gap-2 pt-1">
            {focusAreas.map(({ label, icon: Icon }) => (
              <span
                key={label}
                className="inline-flex items-center gap-2 rounded-full border border-zinc-700/80 bg-white/[0.03] px-3 py-2 text-[11px] text-zinc-300"
              >
                <Icon aria-hidden="true" className="h-3.5 w-3.5 text-primary" />
                {label}
              </span>
            ))}
          </div>

          {isHomePage ? (
            <BlurFade
              delay={BLUR_FADE_DELAY * 8}
              visibleByDefault={safeMotion}
              className="pt-2"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                    Core stack {"//"} levels
                  </p>
                  <Link
                    href={`/${local}/about#skill`}
                    className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] text-primary transition-colors hover:text-foreground"
                  >
                    Full matrix
                    <ArrowRight aria-hidden="true" className="h-3 w-3" />
                  </Link>
                </div>

                <ul className="grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2">
                  {homeSkillHighlights.map((skill) => (
                    <li key={skill.name} className="min-w-0">
                      <SkillCard skill={skill} />
                    </li>
                  ))}
                </ul>
              </div>
            </BlurFade>
          ) : null}
        </div>
      </div>
    </section>
  );
};
