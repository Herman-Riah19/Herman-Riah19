"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import type { SkillLevelItem } from "@/lib/skills";

export function SkillCard({ skill }: { skill: SkillLevelItem }) {
  const t = useTranslations("SkillLevels");
  const proficiency = t(`levels.${skill.level}`);
  const name = skill.nameKey ? t(`items.${skill.nameKey}`) : skill.name;
  const Icon = skill.icon;

  return (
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
              <Icon aria-hidden="true" className="h-5 w-5 text-primary" />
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
  );
}
