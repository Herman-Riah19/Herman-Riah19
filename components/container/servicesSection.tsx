"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import {
  Bot,
  Code2,
  Server,
  Cloud,
  type LucideIcon,
} from "lucide-react";
import BlurFade from "@/components/container/blur-fade";
import { BLUR_FADE_DELAY } from "@/lib/constant";
import { useSafeMotion } from "@/hooks/useSafeMotion";
import { Terminal } from "@/components/magicui/terminal";
import { HexagonPattern } from "@/components/magicui/hexagon-pattern";
import {
  ServicePreviewPanel,
  type ServicePreviewData,
} from "@/components/container/service-preview-panels";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/container/section-heading";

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
  <div className="mt-4 grid grid-cols-2 gap-2 lg:grid-cols-4">
    {services.map((service, index) => {
      const isActive = index === activeServiceIndex;
      const Icon = service.icon;

      return (
        <button
          key={service.id}
          type="button"
          aria-pressed={isActive}
          onClick={() => onSelect(index)}
          className={cn(
            "group relative flex min-h-[4.5rem] min-w-0 touch-manipulation flex-col overflow-hidden rounded-xl border p-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
            isActive
              ? "border-primary/40 bg-primary/[0.06] text-foreground"
              : "border-border/80 bg-card/30 text-muted-foreground hover:border-border hover:bg-card/60 hover:text-foreground",
          )}
        >
          <div className="flex items-center justify-between gap-3">
            <span
              className={cn(
                "font-mono text-[9px] uppercase tracking-[0.2em]",
                isActive ? "text-primary" : "text-muted-foreground/70",
              )}
            >
              0{index + 1}
            </span>
            <Icon
              aria-hidden="true"
              className={cn(
                "h-3.5 w-3.5 shrink-0 transition-colors",
                isActive
                  ? "text-primary"
                  : "text-muted-foreground/70 group-hover:text-foreground",
              )}
            />
          </div>
          <span className="mt-1.5 line-clamp-2 text-[11px] font-medium text-current md:text-xs">
            {service.title}
          </span>
          <p className="mt-0.5 hidden line-clamp-1 text-[10px] leading-4 text-muted-foreground md:block">
            {service.description}
          </p>
          <span
            className="absolute inset-x-0 bottom-0 h-0.5 bg-border/70"
            aria-hidden="true"
          >
            {isActive && isAutoRotateEnabled && (
              <span
                key={service.id}
                className="service-progress block h-full origin-left bg-primary"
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
    requests: t("preview.requests"),
    duration: t("preview.duration"),
    checks: t("preview.checks"),
    alerts: t("preview.alerts"),
    slos: t("preview.slos"),
    issues: t("preview.issues"),
    quiet: t("preview.quiet"),
    open: t("preview.open"),
    operational: t("preview.operational"),
    gateway: t("preview.gateway"),
    live: t("preview.live"),
    context: t("preview.context"),
    toolCalls: t("preview.toolCalls"),
    latency: t("preview.latency"),
    uptime: t("preview.uptime"),
    throughput: t("preview.throughput"),
    recentRequests: t("preview.recentRequests"),
    recentProjects: t("preview.recentProjects"),
    activity: t("preview.activity"),
    overview: t("preview.overview"),
    workspaceLabel: t("preview.workspaceLabel"),
    newProject: t("preview.newProject"),
  };

  return (
    <section
      id="services"
      className="min-h-[calc(100svh+4rem)] w-full border-t border-border bg-background text-foreground"
    >
      <div className="mx-auto flex min-h-[calc(100svh+4rem)] max-w-[90rem] flex-col justify-center px-4 py-4 md:px-8 md:py-6 lg:px-12 lg:py-8">
        <BlurFade delay={BLUR_FADE_DELAY * 3} visibleByDefault={safeMotion}>
          <SectionHeading
            eyebrow={`03 // ${t("Title")}`}
            title={t("Checkout")}
            description={t("Description")}
            titleTestId="features-checkout"
            descriptionTestId="features-description"
            className="mb-12"
          />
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
            className="mx-auto h-auto max-w-7xl rounded-2xl border-border bg-[#101114] text-white shadow-2xl shadow-black/30 md:h-[35rem]"
            contentClassName="relative overflow-hidden rounded-b-2xl p-0 text-white"
          >
            <div className="relative flex h-full min-h-0 flex-col">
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
                className="pointer-events-none absolute inset-0 opacity-20 [mask-image:linear-gradient(to_bottom_right,white,transparent,transparent)]"
              />

              <div
                aria-live={isAutoRotateEnabled ? "off" : "polite"}
                className="relative z-10 flex min-h-0 flex-1 flex-col p-4 md:p-6 lg:p-7"
              >
                <ServicePreviewPanel
                  service={activeService}
                  chartNote={t("chartNote")}
                  labels={previewLabels}
                />
              </div>
            </div>
          </Terminal>

          <ServiceChoices
            services={services}
            activeServiceIndex={activeServiceIndex}
            onSelect={setActiveServiceIndex}
            isAutoRotateEnabled={isAutoRotateEnabled}
          />
        </BlurFade>
      </div>
    </section>
  );
};
