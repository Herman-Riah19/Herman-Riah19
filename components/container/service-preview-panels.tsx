import {
  ArrowRight,
  Bot,
  Braces,
  Cloud,
  Code2,
  Database,
  GitBranch,
  Monitor,
  Network,
  Server,
  ShieldCheck,
  Smartphone,
  Tablet,
} from "lucide-react";

export type ServicePreviewId = "agentic" | "web" | "backend" | "operations";

export interface ServicePreviewData {
  id: ServicePreviewId;
  title: string;
  description: string;
  eyebrow: string;
  highlights: string[];
  stack: string[];
}

export interface ServicePreviewLabels {
  agentOrchestration: string;
  orchestrator: string;
  agent: string;
  responsiveWeb: string;
  apiTopology: string;
  clientApi: string;
  dataLayer: string;
  deliveryPipeline: string;
  pipelineActivity: string;
  build: string;
  test: string;
  release: string;
}

interface PreviewProps {
  service: ServicePreviewData;
  labels: ServicePreviewLabels;
}

const StackChips = ({ technologies }: { technologies: string[] }) => (
  <div className="flex flex-wrap gap-2">
    {technologies.map((technology) => (
      <span
        key={technology}
        className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[10px] text-white/55"
      >
        {technology}
      </span>
    ))}
  </div>
);

const AgenticPreview = ({ service, labels }: PreviewProps) => (
  <div className="space-y-3">
    <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-white/45">
      <Bot aria-hidden="true" className="h-3.5 w-3.5 text-rose-300" />
      {labels.agentOrchestration}
    </div>

    <div className="flex items-center justify-center gap-3 rounded-lg border border-rose-300/20 bg-rose-300/[0.06] px-4 py-2.5">
      <Network aria-hidden="true" className="h-4 w-4 text-rose-300" />
      <span className="text-xs font-medium text-white/85">{labels.orchestrator}</span>
      <span className="font-mono text-[10px] text-white/35">MCP</span>
    </div>

    <div className="grid gap-2 md:grid-cols-3">
      {service.highlights.map((highlight, index) => {
        const AgentIcon = [Bot, Braces, ShieldCheck][index % 3];

        return (
          <div
            key={highlight}
            className="rounded-lg border border-white/10 bg-white/[0.03] p-3"
          >
            <div className="flex items-center justify-between">
              <span className="text-[9px] uppercase tracking-widest text-white/35">
                {labels.agent} 0{index + 1}
              </span>
              <AgentIcon aria-hidden="true" className="h-4 w-4 text-rose-300/80" />
            </div>
            <p className="mt-2 text-xs leading-relaxed text-white/80">
              {highlight}
            </p>
          </div>
        );
      })}
    </div>

    <StackChips technologies={service.stack} />
  </div>
);

const WebPreview = ({ service, labels }: PreviewProps) => (
  <div className="space-y-3 font-sans">
    <div className="flex items-center justify-between gap-3">
      <div className="flex min-w-0 items-center gap-2 text-[10px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
        <Code2 aria-hidden="true" className="h-4 w-4 shrink-0 text-primary" />
        <span className="truncate">{labels.responsiveWeb}</span>
      </div>
      <div
        aria-hidden="true"
        className="flex shrink-0 items-center gap-2 text-muted-foreground/60"
      >
        <Monitor className="h-3.5 w-3.5 text-primary" />
        <Tablet className="h-3.5 w-3.5" />
        <Smartphone className="h-3.5 w-3.5" />
      </div>
    </div>

    <div className="overflow-hidden rounded-xl border border-border bg-card/70 p-2 md:p-3">
      <div className="relative min-h-[10rem] overflow-hidden rounded-lg border border-border bg-background/70 p-3 md:min-h-[12rem]">
        <div className="flex items-center justify-between border-b border-border/80 pb-3">
          <div className="flex items-center gap-2">
            <span className="grid h-6 w-6 place-items-center rounded-md bg-primary/15 text-primary">
              <Code2 aria-hidden="true" className="h-3.5 w-3.5" />
            </span>
            <span className="text-[9px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
              {service.eyebrow}
            </span>
          </div>
          <div aria-hidden="true" className="flex items-center gap-1.5">
            <span className="h-1 w-6 rounded-full bg-muted-foreground/30" />
            <span className="h-1 w-4 rounded-full bg-primary/60" />
          </div>
        </div>

        <div className="relative grid min-h-[6rem] grid-cols-[minmax(0,1fr)_5rem] items-center gap-2 py-2 md:min-h-[8rem] md:grid-cols-[minmax(0,1fr)_10rem]">
          <div className="relative z-10 min-w-0">
            <p className="text-[9px] uppercase tracking-[0.15em] text-primary">
              {labels.responsiveWeb}
            </p>
            <h4 className="mt-1.5 line-clamp-2 font-serif text-sm font-semibold leading-snug text-foreground md:text-base">
              {service.highlights[0]}
            </h4>
            <div aria-hidden="true" className="mt-2 flex items-center gap-2">
              <span className="h-4 w-16 rounded-full bg-primary/80" />
              <span className="h-4 w-9 rounded-full border border-border" />
            </div>
          </div>
          <div
            aria-hidden="true"
            className="relative h-16 overflow-hidden rounded-lg border border-primary/15 bg-gradient-to-br from-primary/20 via-card to-muted md:h-32"
          >
            <span className="absolute -right-6 -top-5 h-24 w-24 rounded-full border border-primary/30" />
            <span className="absolute right-2 top-5 h-14 w-14 rounded-full border border-primary/30" />
            <span className="absolute bottom-3 left-2 h-5 w-8 rounded-sm border border-primary/40 bg-primary/10" />
            <span className="absolute bottom-3 right-2 h-8 w-5 rounded-sm border border-primary/25 bg-background/40" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 md:grid-cols-3">
          {service.highlights.map((highlight, index) => (
            <div
              key={highlight}
              className="min-w-0 rounded-lg border border-primary/15 bg-primary/[0.04] p-2"
            >
              <div className="mb-1.5 flex items-center gap-1.5">
                <span className="h-1 w-4 rounded-full bg-primary/70" />
                <span className="text-[9px] font-medium tabular-nums text-primary">
                  0{index + 1}
                </span>
              </div>
              <p className="text-[10px] leading-relaxed text-foreground/80">
                {highlight}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {service.stack.map((technology) => (
          <span
            key={technology}
            className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[9px] text-white/60"
          >
            {technology}
          </span>
        ))}
      </div>
    </div>
  </div>
);

const BackendPreview = ({ service, labels }: PreviewProps) => {
  const dataStores = service.stack.filter((technology) =>
    /postgres|redis|sql|database/i.test(technology)
  );

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-white/45">
        <Network aria-hidden="true" className="h-3.5 w-3.5 text-sky-300" />
        {labels.apiTopology}
      </div>

      <div className="grid items-stretch gap-2 md:grid-cols-[1fr_auto_1.6fr_auto_1fr] md:items-center">
        <div className="flex min-h-20 flex-col items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] p-3 text-center">
          <Code2 aria-hidden="true" className="h-4 w-4 text-sky-300" />
          <span className="text-[10px] uppercase tracking-wider text-white/65">
            {labels.clientApi}
          </span>
        </div>
        <ArrowRight aria-hidden="true" className="mx-auto hidden h-4 w-4 text-sky-300/60 md:block" />

        <div className="grid gap-2">
          {service.highlights.map((highlight, index) => (
            <div
              key={highlight}
              className="flex min-h-14 items-center gap-2 rounded-lg border border-sky-300/15 bg-sky-300/[0.04] px-3 py-2"
            >
              <Server aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-sky-300/80" />
              <span className="min-w-0 text-xs leading-relaxed text-white/75">
                {highlight}
              </span>
              <span className="ml-auto font-mono text-[9px] text-white/30">
                0{index + 1}
              </span>
            </div>
          ))}
        </div>

        <ArrowRight aria-hidden="true" className="mx-auto hidden h-4 w-4 text-sky-300/60 md:block" />
        <div className="flex min-h-20 flex-col items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] p-3 text-center">
          <Database aria-hidden="true" className="h-4 w-4 text-sky-300" />
          <span className="text-[10px] uppercase tracking-wider text-white/65">
            {labels.dataLayer}
          </span>
          <span className="text-[10px] text-white/40">
            {dataStores.join(" · ") || service.stack.slice(-2).join(" · ")}
          </span>
        </div>
      </div>

      <StackChips technologies={service.stack} />
    </div>
  );
};

const OperationsPreview = ({
  service,
  chartNote,
  labels,
}: PreviewProps & { chartNote: string }) => (
  <div className="space-y-3">
    <div className="flex items-center gap-3">
      <div className="rounded-lg border border-emerald-300/20 bg-emerald-300/10 p-2 text-emerald-300">
        <Cloud aria-hidden="true" className="h-4 w-4" />
      </div>
      <div>
        <div className="text-[10px] uppercase tracking-[0.18em] text-white/40">
          {labels.deliveryPipeline}
        </div>
      </div>
    </div>

    <div className="grid gap-3 md:grid-cols-[minmax(0,1.3fr)_minmax(9rem,0.9fr)]">
      <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3 md:p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-xs font-medium text-white/80">
              {labels.pipelineActivity}
            </div>
            <p className="mt-1 text-[10px] text-white/40">{chartNote}</p>
          </div>
          <GitBranch aria-hidden="true" className="h-4 w-4 text-emerald-300/70" />
        </div>

        <svg
          aria-hidden="true"
          viewBox="0 0 640 190"
          preserveAspectRatio="none"
          className="mt-3 h-24 w-full overflow-visible"
        >
          <path
            d="M0 30H640M0 75H640M0 120H640M0 165H640"
            stroke="rgba(255,255,255,0.08)"
            strokeDasharray="3 7"
          />
          <path
            d="M0 142C45 138 58 100 102 105S158 151 202 118 258 72 300 92 356 142 402 105 452 58 500 79 560 130 640 45"
            fill="none"
            stroke="#6ee7b7"
            strokeWidth="3"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M0 160C60 154 70 132 118 140S176 160 222 134 270 120 310 126 365 150 410 130 472 112 520 126 588 140 640 104"
            fill="none"
            stroke="#fb7185"
            strokeOpacity="0.7"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        <div className="mt-2 flex justify-between font-mono text-[9px] uppercase tracking-wider text-white/35">
          <span>{labels.build}</span>
          <span>{labels.test}</span>
          <span>{labels.release}</span>
        </div>
      </div>

      <div className="space-y-2">
        {service.highlights.map((highlight, index) => (
          <div
            key={highlight}
            className="flex min-h-14 items-center gap-3 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2"
          >
            <span className="font-mono text-[10px] text-emerald-300/70">
              0{index + 1}
            </span>
            <span className="text-xs leading-relaxed text-white/75">
              {highlight}
            </span>
          </div>
        ))}
      </div>
    </div>

    <StackChips technologies={service.stack} />
  </div>
);

export const ServicePreviewPanel = ({
  service,
  chartNote,
  labels,
}: PreviewProps & { chartNote: string }) => {
  switch (service.id) {
    case "agentic":
      return <AgenticPreview service={service} labels={labels} />;
    case "web":
      return <WebPreview service={service} labels={labels} />;
    case "backend":
      return <BackendPreview service={service} labels={labels} />;
    case "operations":
      return (
        <OperationsPreview
          service={service}
          chartNote={chartNote}
          labels={labels}
        />
      );
  }
};
