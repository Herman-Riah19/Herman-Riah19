"use client";
import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { useLocale, useTranslations } from "next-intl";
import { usePathname } from "next/navigation";
import { BLUR_FADE_DELAY } from "@/lib/constant";
import BlurFade from "@/components/container/blur-fade";
import { SectionHeading } from "@/components/container/section-heading";
import { AnimateWelcomeBack } from "../animation/animateWelcome";
import {
  ArrowRight,
  BriefcaseBusiness,
  Check,
  Code2,
  SearchCheck,
  type LucideIcon,
} from "lucide-react";

export default function Pricing() {
  const t = useTranslations("Home");
  const locale = useLocale();
  const pathname = usePathname();

  const services = [
    {
      title: t("Pricing.column1.title"),
      price: t("Pricing.column1.price"),
      features: [
        t("Pricing.column1.features.feature1"),
        t("Pricing.column1.features.feature2"),
        t("Pricing.column1.features.feature3"),
        t("Pricing.column1.features.feature4"),
        t("Pricing.column1.features.feature5"),
      ],
      popular: false,
      icon: Code2,
    },
    {
      title: t("Pricing.column2.title"),
      price: t("Pricing.column2.price"),
      features: [
        t("Pricing.column2.features.feature1"),
        t("Pricing.column2.features.feature2"),
        t("Pricing.column2.features.feature3"),
        t("Pricing.column2.features.feature4"),
        t("Pricing.column2.features.feature5"),
      ],
      popular: true,
      icon: BriefcaseBusiness,
    },
    {
      title: t("Pricing.column3.title"),
      price: t("Pricing.column3.price"),
      features: [
        t("Pricing.column3.features.feature1"),
        t("Pricing.column3.features.feature2"),
        t("Pricing.column3.features.feature3"),
        t("Pricing.column3.features.feature4"),
        t("Pricing.column3.features.feature5"),
      ],
      popular: false,
      icon: SearchCheck,
    },
  ];

  return (
    <section
      id="pricing"
      className="w-full bg-background text-foreground"
    >
      <div className="px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
        <BlurFade delay={BLUR_FADE_DELAY * 11}>
          <SectionHeading
            eyebrow="Service catalog / 06"
            title={t("Pricing.Checkout")}
            titleAs={pathname === `/${locale}/pricing` ? "h1" : "h2"}
            size="display"
            description={t("Pricing.Description")}
            stats={[
              { label: "Offers", value: "03" },
              { label: "Response", value: "Available", indicator: true },
            ]}
          />
        </BlurFade>
        <div className="grid auto-rows-fr grid-cols-1 items-stretch border-l border-t border-border md:grid-cols-3">
          {services.map((service, idx) => {
            const Icon: LucideIcon = service.icon;

            return (
              <AnimateWelcomeBack key={service.title} className="h-full">
                <Card
                  className={`group relative flex h-full flex-col overflow-hidden rounded-none border-0 border-b border-r bg-card/50 shadow-none ${
                    service.popular
                      ? "border-primary/50"
                      : "border-border"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-1 ${
                      service.popular ? "bg-primary" : "bg-border"
                    }`}
                  />
                  <CardHeader className="border-b border-border p-5 pt-6 sm:p-6 sm:pt-7 md:min-h-48">
                    <div className="mb-5 flex items-center justify-between">
                      <span
                        className={`grid h-11 w-11 place-items-center rounded-lg border ${
                          service.popular
                            ? "border-primary/30 bg-primary/10 text-primary"
                            : "border-border bg-muted/50 text-muted-foreground group-hover:text-primary"
                        }`}
                      >
                        <Icon aria-hidden="true" className="h-5 w-5" />
                      </span>
                      {service.popular && (
                        <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-[10px] font-mono font-semibold uppercase tracking-wider text-primary">
                          {t("Pricing.popularLabel")}
                        </span>
                      )}
                    </div>
                    <div className="mb-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                      0{idx + 1} // {t("Pricing.offerLabel")}
                    </div>
                    <CardTitle className="line-clamp-2 min-h-[3.5rem] text-balance font-serif text-xl leading-snug tracking-tight text-foreground sm:text-2xl">
                      {service.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-1 flex-col p-5 pt-5 sm:p-6 sm:pt-6">
                    <div className="mb-6 min-h-20">
                      <span className="mb-1 block font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                        {t("Pricing.priceLabel")}
                      </span>
                      <p className="font-serif text-2xl leading-tight tracking-tight text-foreground sm:text-3xl">
                        {service.price}
                      </p>
                    </div>
                    <ul className="mb-8 flex-1 space-y-3 font-sans text-sm leading-relaxed text-muted-foreground">
                      {service.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-3 border-b border-border/60 pb-3 last:border-0"
                        >
                          <Check
                            aria-hidden="true"
                            className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Button
                      asChild
                      className="mt-auto h-12 w-full rounded-lg font-mono text-xs uppercase tracking-wider"
                      variant={service.popular ? "default" : "outline"}
                    >
                      <a href="#contact">
                        {t("Pricing.contactButton")}
                        <ArrowRight aria-hidden="true" className="ml-1 h-4 w-4" />
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              </AnimateWelcomeBack>
            );
          })}
        </div>
      </div>
    </section>
  );
}
