"use client";
import { useTranslations } from "next-intl";
import { SectionHeading } from "@/components/container/section-heading";

export function Slogan() {
  const t = useTranslations("Home");
  return (
    <div className="w-full bg-background text-foreground font-mono border-t border-border overflow-hidden">
      <div className="px-4 py-10 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="Slogan // System"
          title={t("Slogan")}
          description={t("Services")}
          titleAs="h2"
          size="display"
          className="mb-0"
        />
      </div>
    </div>
  );
}
