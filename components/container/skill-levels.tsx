"use client";

import { SectionHeading } from "@/components/container/section-heading";
import { useTranslations } from "next-intl";
import { Badge } from "@/components/ui/badge";
import { SkillCard } from "@/components/card/skill-card";
import {
  skillCategories,
  skillCategoryIds,
  type SkillLevelItem,
} from "@/lib/skills";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";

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
            {skillCategoryIds.map((category) => (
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

          {skillCategoryIds.map((category) => (
            <TabsContent
              key={category}
              value={category}
              className="mt-5 min-w-0 focus-visible:ring-primary"
            >
              <p className="mb-4 max-w-3xl text-xs leading-6 text-muted-foreground sm:text-sm">
                {t(`categoryDescriptions.${category}`)}
              </p>

              <ul className="grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2">
                {skillCategories[category].map((skill: SkillLevelItem) => (
                  <li key={skill.name} className="min-w-0">
                    <SkillCard skill={skill} />
                  </li>
                ))}
              </ul>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
