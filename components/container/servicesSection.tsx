"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import {
  Bot,
  Code2,
  Server,
  Cloud,
  Terminal as TerminalIcon,
  ArrowUpRight,
  Pause,
  Play,
  type LucideIcon,
} from "lucide-react";
import BlurFade from "@/components/container/blur-fade";
import { BLUR_FADE_DELAY } from "@/lib/constant";
import { useSafeMotion } from "@/hooks/useSafeMotion";
import { Terminal } from "@/components/magicui/terminal";
import { HexagonPattern } from "@/components/magicui/hexagon-pattern";
import { BorderBeam } from "@/components/magicui/border-beam";
import {
  ServicePreviewPanel,
  type ServicePreviewData,
} from "@/components/container/service-preview-panels";
import { cn } from "@/lib/utils";

const SERVICE_ROTATION_DELAY = 7000;

const getStringList = (value: unknown): string[] => {
  if (
    !Array.isArray(value) ||
    !value.every((item): item is string => typeof item === "string")
  ) {
    throw new Error("Service highlights must be a list of strings.");
  }

  return value;
};

interface ServiceChoicesProps {
  services: (ServicePreviewData & { icon: LucideIcon })[];
  activeServiceIndex: number;
  onSelect: (index: number) => void;
  isAutoRotateEnabled: boolean;
}

const ServiceChoices = ({
  services,
  activeServiceIndex,
  onSelect,
  isAutoRotateEnabled,
}: ServiceChoicesProps) => (
  <div className="relative z-10 grid grid-cols-2 border-t border-white/10 bg-black/10 lg:grid-cols-4">
    {services.map((service, index) => {
      const isActive = index === activeServiceIndex;

      return (
        <button
          key={service.id}
          type="button"
          aria-pressed={isActive}
          onClick={() => onSelect(index)}
          className={cn(
            "group relative min-h-24 min-w-0 touch-manipulation border-b border-white/10 p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary last:border-b-0 sm:border-r sm:last:border-r-0 lg:border-b-0",
            isActive
              ? "bg-white/[0.06] text-white"
              : "text-white/50 hover:bg-white/[0.04] hover:text-white/80",
          )}
        >
          <div className="flex items-center justify-between gap-3">
            <span className="line-clamp-2 text-xs font-medium md:text-sm">
              {service.title}
            </span>
            <ArrowUpRight
              aria-hidden="true"
              className={cn(
                "h-4 w-4 shrink-0 transition-transform",
                isActive
                  ? "text-rose-300"
                  : "opacity-40 group-hover:-translate-y-0.5 group-hover:translate-x-0.5",
              )}
            />
          </div>
          <p className="mt-1 hidden line-clamp-1 text-xs leading-relaxed opacity-60 md:block">
            {service.description}
          </p>
          <span
            className="absolute inset-x-4 bottom-0 h-1 overflow-hidden rounded-full bg-white/10"
            aria-hidden="true"
          >
            {isActive && isAutoRotateEnabled && (
              <span
                key={service.id}
                className="service-progress block h-full origin-left rounded-full bg-primary"
                style={{
                  animation: `service-progress ${SERVICE_ROTATION_DELAY}ms linear forwards`,
                }}
              />
            )}
          </span>
        </button>
      );
    })}
  </div>
);

export const ServicesSection = () => {
  const t = useTranslations("Home.Features");
  const safeMotion = useSafeMotion();
  const [activeServiceIndex, setActiveServiceIndex] = useState(0);
  const [isAutoRotateEnabled, setIsAutoRotateEnabled] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const services: (ServicePreviewData & { icon: LucideIcon })[] = [
    {
      id: "agentic",
      title: t("feature1.title"),
      description: t("feature1.text"),
      eyebrow: t("feature1.eyebrow"),
      highlights: getStringList(t.raw("feature1.highlights")),
      icon: Bot,
      stack: [
        "Opencode",
        "MCP Servers",
        "Autonomous Swarms",
        "Claude Code & Cline",
        "Self-Healing Tests",
        "RAG & Tool Calling",
      ],
    },
    {
      id: "web",
      title: t("feature2.title"),
      description: t("feature2.text"),
      eyebrow: t("feature2.eyebrow"),
      highlights: getStringList(t.raw("feature2.highlights")),
      icon: Code2,
      stack: [
        "Next.js 15",
        "React 19",
        "TypeScript",
        "Tailwind CSS",
        "Framer Motion",
      ],
    },
    {
      id: "backend",
      title: t("feature3.title"),
      description: t("feature3.text"),
      eyebrow: t("feature3.eyebrow"),
      highlights: getStringList(t.raw("feature3.highlights")),
      icon: Server,
      stack: [
        "NestJS",
        "FastAPI",
        "Rust",
        "PostgreSQL",
        "Redis",
        "GraphQL",
        "tRPC",
      ],
    },
    {
      id: "operations",
      title: t("feature4.title"),
      description: t("feature4.text"),
      eyebrow: t("feature4.eyebrow"),
      highlights: getStringList(t.raw("feature4.highlights")),
      icon: Cloud,
      stack: [
        "Docker",
        "GitHub Actions",
        "AWS",
        "Dokploy",
        "GitLab CI",
        "Linux",
      ],
    },
  ];

  const activeService = services[activeServiceIndex];
  const ActiveIcon = activeService.icon;

  useEffect(() => {
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    setPrefersReducedMotion(motionPreference.matches);
    if (motionPreference.matches) {
      setIsAutoRotateEnabled(false);
    }

    const handleMotionPreferenceChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
      if (event.matches) {
        setIsAutoRotateEnabled(false);
      }
    };

    motionPreference.addEventListener("change", handleMotionPreferenceChange);
    return () =>
      motionPreference.removeEventListener(
        "change",
        handleMotionPreferenceChange,
      );
  }, []);

  useEffect(() => {
    if (!isAutoRotateEnabled) {
      return;
    }

    const timeout = window.setTimeout(() => {
      setActiveServiceIndex((index) => (index + 1) % services.length);
    }, SERVICE_ROTATION_DELAY);

    return () => window.clearTimeout(timeout);
  }, [activeServiceIndex, isAutoRotateEnabled, services.length]);

  const previewLabels = {
    agentOrchestration: t("preview.agentOrchestration"),
    orchestrator: t("preview.orchestrator"),
    agent: t("preview.agent"),
    responsiveWeb: t("preview.responsiveWeb"),
    apiTopology: t("preview.apiTopology"),
    clientApi: t("preview.clientApi"),
    dataLayer: t("preview.dataLayer"),
    deliveryPipeline: t("preview.deliveryPipeline"),
    pipelineActivity: t("preview.pipelineActivity"),
    build: t("preview.build"),
    test: t("preview.test"),
    release: t("preview.release"),
  };

  return (
    <section
      id="services"
      className="min-h-[calc(100svh+4rem)] w-full border-t border-border bg-background text-foreground"
    >
      <div className="mx-auto flex min-h-[calc(100svh+4rem)] max-w-[90rem] flex-col justify-center px-4 py-4 md:px-8 md:py-6 lg:px-12 lg:py-8">
        <BlurFade delay={BLUR_FADE_DELAY * 3} visibleByDefault={safeMotion}>
          <div className="flex flex-col space-y-3 max-w-3xl mb-12">
            <div className="flex items-center gap-2 text-xs uppercase text-muted-foreground tracking-widest">
              <TerminalIcon
                  aria-hidden="true"
                  className="h-3.5 w-3.5 text-primary"
                />
                <span>03 // {t("Title")}</span>
            </div>
           <h2
              className="text-balance font-serif text-2xl leading-tight tracking-tight text-foreground sm:text-3xl"
              data-testid="features-checkout"
            >
              {t("Checkout")}
            </h2>
            <span className="block h-1 w-14 rounded-full bg-primary/80" />
            <p
              className="font-sans text-sm sm:text-base text-muted-foreground leading-relaxed max-w-xl"
              data-testid="features-description"
            >
              {t("Description")}
            </p>
          </div>
        </BlurFade>

        <BlurFade
          delay={BLUR_FADE_DELAY * 5}
          visibleByDefault={safeMotion || prefersReducedMotion}
          className="w-full"
        >
          <Terminal
            mode="window"
            title="HERMAN / ENGINEERING"
            status={`WORKSPACE / ${activeService.eyebrow}`}
            className="mx-auto h-auto max-w-7xl rounded-2xl border-white/10 bg-[#101114] text-white shadow-2xl shadow-black/30"
            contentClassName="relative overflow-hidden rounded-b-2xl p-0 text-white"
          >
            <div className="relative min-h-[22rem] md:min-h-[26rem] lg:min-h-[28rem]">
              <HexagonPattern
                hexagons={[
                  [1, 1],
                  [4, 4],
                  [2, 2],
                  [3, 4],
                  [5, 4],
                  [8, 2],
                  [6, 3],
                  [8, 5],
                ]}
                className="pointer-events-none absolute inset-0 opacity-25 [mask-image:linear-gradient(to_bottom_right,white,transparent,transparent)]"
              />
              {isAutoRotateEnabled && !prefersReducedMotion && (
                <BorderBeam
                  size={160}
                  duration={12}
                  colorFrom="#fb7185"
                  colorTo="#a855f7"
                />
              )}

              <div
                aria-live={isAutoRotateEnabled ? "off" : "polite"}
                className="relative z-10 grid gap-4 p-4 md:gap-6 md:p-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-center lg:gap-8"
              >
                <div className="space-y-3">
                  <div className="flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-white/60">
                    <ActiveIcon
                      aria-hidden="true"
                      className="h-3.5 w-3.5 text-rose-300"
                    />
                    {activeService.eyebrow}
                  </div>
                  <h3
                    className="text-balance font-serif text-lg tracking-tight text-white md:text-2xl"
                    data-testid={`feature-${activeServiceIndex}-title`}
                  >
                    {activeService.title}
                  </h3>
                  <p
                    className="font-sans text-xs leading-relaxed text-white/70 md:text-sm"
                    data-testid={`feature-${activeServiceIndex}-content`}
                  >
                    {activeService.description}
                  </p>
                </div>

                <div className="relative z-10 min-w-0 overflow-hidden rounded-xl border border-white/10 bg-black/20 p-4 md:p-6">
                  <ServicePreviewPanel
                    service={activeService}
                    chartNote={t("chartNote")}
                    labels={previewLabels}
                  />
                </div>
              </div>

              <ServiceChoices
                services={services}
                activeServiceIndex={activeServiceIndex}
                onSelect={setActiveServiceIndex}
                isAutoRotateEnabled={isAutoRotateEnabled}
              />
            </div>
          </Terminal>
        </BlurFade>
      </div>
    </section>
  );
};
