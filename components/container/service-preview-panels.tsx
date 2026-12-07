import {
  ArrowRight,
  Bot,
  Code2,
  Database,
  FolderKanban,
  Globe,
  LayoutDashboard,
  Monitor,
  Server,
  Settings,
  Users,
  type LucideIcon,
} from "lucide-react";
import { FlowDiagram } from "@/components/mdx/flow-diagram";
import { cn } from "@/lib/utils";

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
  requests: string;
  duration: string;
  checks: string;
  alerts: string;
  slos: string;
  issues: string;
  quiet: string;
  open: string;
  operational: string;
  gateway: string;
  live: string;
  context: string;
  toolCalls: string;
  latency: string;
  uptime: string;
  throughput: string;
  recentRequests: string;
  recentProjects: string;
  activity: string;
  overview: string;
  workspaceLabel: string;
  newProject: string;
}

interface PreviewProps {
  service: ServicePreviewData;
  labels: ServicePreviewLabels;
}

/* ---------------------------------------------------------------- */
/*  Shared building blocks                                          */
/* ---------------------------------------------------------------- */

const PanelHeader = ({
  service,
  icon: Icon,
  badge,
}: {
  service: ServicePreviewData;
  icon: LucideIcon;
  badge: string;
}) => (
  <div className="flex shrink-0 items-start justify-between gap-3">
    <div className="min-w-0">
      <div className="flex items-center gap-2 text-[9px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
        <Icon aria-hidden="true" className="h-3.5 w-3.5 text-primary" />
        {service.eyebrow}
      </div>
      <h3 className="mt-1 line-clamp-2 font-serif text-lg tracking-tight text-foreground md:text-2xl">
        {service.title}
      </h3>
    </div>
    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-primary/25 bg-primary/10 px-2.5 py-1 text-[8px] font-medium uppercase tracking-[0.16em] text-primary">
      <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
      {badge}
    </span>
  </div>
);

const StackChips = ({ technologies }: { technologies: string[] }) => (
  <div className="mt-3 flex shrink-0 flex-wrap gap-1.5">
    {technologies.map((technology) => (
      <span
        key={technology}
        className="rounded border border-border/70 bg-card/40 px-2 py-0.5 text-[9px] text-muted-foreground"
      >
        {technology}
      </span>
    ))}
  </div>
);

const MicroStat = ({ label, value }: { label: string; value: string }) => (
  <div className="min-w-0 rounded-md border border-border/60 bg-card/40 px-2 py-1.5">
    <div className="truncate text-[8px] uppercase tracking-[0.12em] text-muted-foreground">
      {label}
    </div>
    <div className="mt-0.5 truncate font-mono text-[11px] font-semibold text-foreground">
      {value}
    </div>
  </div>
);

const HighlightTiles = ({
  highlights,
  label,
}: {
  highlights: string[];
  label: string;
}) => (
  <div className="grid content-start gap-2 md:h-full md:auto-rows-fr md:content-stretch">
    {highlights.map((highlight, index) => (
      <div
        key={highlight}
        className="flex flex-col justify-center gap-1 rounded-lg border border-border/70 bg-card/40 p-2.5"
      >
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-primary/80">
            {label} 0{index + 1}
          </span>
          <span
            aria-hidden="true"
            className="h-1 w-1 rounded-full bg-primary/60"
          />
        </div>
        <p className="mt-1 text-[10px] leading-4 text-foreground/85 md:text-[11px]">
          {highlight}
        </p>
      </div>
    ))}
  </div>
);

/* ---------------------------------------------------------------- */
/*  1. Agentic — orchestration flow                                 */
/* ---------------------------------------------------------------- */

const AGENTIC_FLOW = `
lane user: User | input
lane agent: OpenCode | planner
lane tool: Tools | MCP · repo

node prompt start user 1 : Prompt
node plan step agent 1 : Orchestrator | plan tools
node mcp step tool 1 : Read · Edit · Bash | context
node answer end user 2 : Response | diff · tests

prompt -> plan
plan -> mcp
mcp -> answer
`;

const AGENT_STEPS = [
  { label: "Prompt", detail: "user input" },
  { label: "Orchestrator", detail: "plan · tools" },
  { label: "MCP tools", detail: "read · edit · bash" },
  { label: "Response", detail: "diff · tests" },
];

const AgenticPreview = ({ service, labels }: PreviewProps) => (
  <div className="flex h-full min-h-0 flex-col">
    <PanelHeader service={service} icon={Bot} badge={labels.live} />

    <div className="mt-3 grid min-h-0 flex-1 gap-3 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
      <div className="flex min-h-0 flex-col overflow-hidden rounded-lg border border-border/70 bg-card/30 p-3">
        <div className="flex shrink-0 items-center justify-between pb-2">
          <span className="text-[9px] uppercase tracking-[0.18em] text-muted-foreground">
            {labels.agentOrchestration}
          </span>
          <span className="font-mono text-[9px] text-primary">
            {service.highlights.length} {labels.agent}s
          </span>
        </div>

        <div className="hidden min-h-0 flex-1 items-center md:flex">
          <div className="w-full">
            <FlowDiagram source={AGENTIC_FLOW} compact />
          </div>
        </div>

        <ol className="space-y-1.5 md:hidden">
          {AGENT_STEPS.map((step, index) => (
            <li
              key={step.label}
              className="relative flex items-center gap-2 rounded-md border border-border/60 bg-card/40 px-2 py-1.5"
            >
              <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-primary/10 font-mono text-[8px] text-primary">
                {index + 1}
              </span>
              <div className="min-w-0">
                <p className="truncate text-[10px] font-medium text-foreground">
                  {step.label}
                </p>
                <p className="truncate text-[8px] text-muted-foreground">
                  {step.detail}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-2 hidden shrink-0 grid-cols-3 gap-1.5 border-t border-border/60 pt-2 md:grid">
          <MicroStat label={labels.context} value="128k" />
          <MicroStat label={labels.toolCalls} value="12" />
          <MicroStat label={labels.latency} value="1.4s" />
        </div>
      </div>

      <HighlightTiles highlights={service.highlights} label={labels.agent} />
    </div>

    <StackChips technologies={service.stack} />
  </div>
);

/* ---------------------------------------------------------------- */
/*  2. Web — browser / product preview                              */
/* ---------------------------------------------------------------- */

const WEB_PROJECTS = ["Design system", "Analytics", "API console"];

const WebPreview = ({ service, labels }: PreviewProps) => (
  <div className="flex h-full min-h-0 flex-col">
    <PanelHeader service={service} icon={Code2} badge={labels.live} />

    <div className="mt-3 grid min-h-0 flex-1 gap-3 md:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]">
      <div className="flex min-h-0 flex-col overflow-hidden rounded-lg border border-border/70 bg-background/50">
        <div className="flex shrink-0 items-center gap-2 border-b border-border/60 bg-card/60 px-3 py-2">
          <span className="flex gap-1" aria-hidden="true">
            <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground/40" />
            <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground/30" />
            <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground/20" />
          </span>
          <span className="mx-auto min-w-0 flex-1 truncate rounded-full border border-border/60 bg-background/70 px-3 py-0.5 text-center text-[9px] text-muted-foreground">
            herman.dev
          </span>
          <Globe aria-hidden="true" className="h-3 w-3 text-muted-foreground" />
        </div>

        <div className="flex min-h-0 flex-1">
          <aside className="hidden w-14 shrink-0 flex-col gap-2 border-r border-border/60 bg-card/30 p-2 md:flex">
            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-primary text-[9px] font-semibold text-white">
              H
            </span>
            <div className="mt-1 flex flex-col gap-1.5">
              {[
                { icon: LayoutDashboard, active: true },
                { icon: FolderKanban, active: false },
                { icon: Users, active: false },
                { icon: Settings, active: false },
              ].map(({ icon: Icon, active }, index) => (
                <span
                  key={index}
                  className={cn(
                    "flex h-6 w-6 items-center justify-center rounded-md border",
                    active
                      ? "border-primary/30 bg-primary/10 text-primary"
                      : "border-border/60 bg-background/40 text-muted-foreground",
                  )}
                >
                  <Icon aria-hidden="true" className="h-3 w-3" />
                </span>
              ))}
            </div>
          </aside>

          <div className="flex min-w-0 flex-1 flex-col gap-2.5 p-3">
            <div className="flex shrink-0 items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="text-[10px] font-medium text-foreground">
                  {labels.overview}
                </div>
                <div className="text-[8px] text-muted-foreground">
                  {labels.workspaceLabel}
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-1.5">
                <span className="hidden rounded-md bg-primary px-2 py-1 text-[8px] font-medium text-white sm:inline">
                  {labels.newProject}
                </span>
                <span className="flex h-5 w-5 items-center justify-center rounded-full border border-border/70 bg-card text-[7px] text-foreground/70">
                  HR
                </span>
              </div>
            </div>

          <div className="grid shrink-0 grid-cols-3 gap-2">
            {[
              { value: "99", label: "Lighthouse" },
              { value: "1.2s", label: "LCP" },
              { value: "A+", label: "A11y" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-md border border-border/60 bg-card/40 px-2 py-1.5"
              >
                <div className="font-mono text-[11px] font-semibold text-primary">
                  {stat.value}
                </div>
                <div className="text-[8px] uppercase tracking-[0.12em] text-muted-foreground">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          <div className="grid min-h-[8rem] flex-1 gap-2 md:min-h-0 md:grid-cols-[1.25fr_1fr]">
            <div className="flex min-h-0 flex-col rounded-md border border-border/60 bg-card/30 p-2">
              <div className="flex shrink-0 items-center justify-between gap-2">
                <span className="text-[8px] uppercase tracking-[0.14em] text-muted-foreground">
                  {labels.recentProjects}
                </span>
                <span className="rounded border border-primary/25 bg-primary/10 px-1.5 py-0.5 font-mono text-[8px] leading-none text-primary">
                  +
                </span>
              </div>
              <div className="mt-1.5 grid gap-1">
                {WEB_PROJECTS.map((project, index) => (
                  <div
                    key={project}
                    className="flex items-center gap-2 rounded border border-border/50 bg-background/40 px-2 py-1.5"
                  >
                    <span
                      aria-hidden="true"
                      className={
                        index === 0
                          ? "h-1.5 w-1.5 rounded-full bg-primary"
                          : index === 1
                            ? "h-1.5 w-1.5 rounded-full bg-primary/60"
                            : "h-1.5 w-1.5 rounded-full bg-muted-foreground/40"
                      }
                    />
                    <span className="min-w-0 flex-1 truncate text-[9px] text-foreground/80">
                      {project}
                    </span>
                    <span className="font-mono text-[8px] text-muted-foreground">
                      0{index + 1}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex min-h-0 flex-col rounded-md border border-border/60 bg-card/30 p-2">
              <span className="text-[8px] uppercase tracking-[0.14em] text-muted-foreground">
                {labels.activity}
              </span>
              <div className="mt-1.5 grid gap-1">
                {[labels.build, labels.test, labels.release].map(
                  (item, index) => (
                    <div key={item} className="flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="h-1 w-1 rounded-full bg-primary"
                      />
                      <span className="min-w-0 flex-1 truncate text-[9px] text-foreground/75">
                        {item}
                      </span>
                      <span className="font-mono text-[8px] text-muted-foreground">
                        {["2m", "12m", "1h"][index]}
                      </span>
                    </div>
                  ),
                )}
              </div>
              <div className="mt-auto flex items-center gap-1 border-t border-border/50 pt-1.5">
                {["A", "M", "K"].map((initial) => (
                  <span
                    key={initial}
                    className="flex h-4 w-4 items-center justify-center rounded-full border border-border/70 bg-card text-[7px] text-foreground/70"
                  >
                    {initial}
                  </span>
                ))}
                <span className="text-[8px] text-muted-foreground">+3</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>

      <HighlightTiles highlights={service.highlights} label="UI" />
    </div>

    <StackChips technologies={service.stack} />
  </div>
);

/* ---------------------------------------------------------------- */
/*  3. Backend — API topology                                       */
/* ---------------------------------------------------------------- */

const BACKEND_SERVICES = ["NestJS", "FastAPI", "Rust"];
const BACKEND_DATA = ["PostgreSQL", "Redis"];
const BACKEND_REQUESTS = [
  { method: "GET", path: "/api/projects", status: "200", duration: "12ms" },
  { method: "POST", path: "/api/auth", status: "201", duration: "34ms" },
  { method: "GET", path: "/api/users", status: "200", duration: "8ms" },
];

const TopologyArrow = () => (
  <ArrowRight
    aria-hidden="true"
    className="mx-auto hidden h-4 w-4 shrink-0 text-primary/60 md:block"
  />
);

const BackendPreview = ({ service, labels }: PreviewProps) => (
  <div className="flex h-full min-h-0 flex-col">
    <PanelHeader service={service} icon={Server} badge={labels.operational} />

    <div className="mt-3 flex min-h-0 flex-1 flex-col gap-3">
      <div className="grid shrink-0 grid-cols-3 gap-2">
        <MicroStat label={labels.latency} value="42 ms" />
        <MicroStat label={labels.uptime} value="99.98%" />
        <MicroStat label={labels.throughput} value="1.2k rps" />
      </div>

      <div className="grid min-h-0 flex-1 gap-2 md:grid-cols-[minmax(0,0.85fr)_auto_minmax(0,1.35fr)_auto_minmax(0,1fr)] md:items-center">
        <div className="flex flex-col items-center justify-center gap-1 rounded-lg border border-border/70 bg-card/40 p-3 text-center">
          <Code2 aria-hidden="true" className="h-4 w-4 text-primary" />
          <span className="text-[8px] uppercase tracking-[0.16em] text-muted-foreground">
            {labels.clientApi}
          </span>
          <span className="text-[10px] text-foreground/80">React · Next.js</span>
        </div>

        <TopologyArrow />

        <div className="min-w-0 rounded-lg border border-primary/20 bg-primary/[0.04] p-2">
          <div className="mb-1.5 flex items-center justify-between gap-2 px-1">
            <span className="text-[8px] uppercase tracking-[0.16em] text-muted-foreground">
              {labels.apiTopology}
            </span>
            <span className="font-mono text-[8px] text-primary">
              {labels.gateway}
            </span>
          </div>
          <div className="grid gap-1">
            {BACKEND_SERVICES.map((name, index) => (
              <div
                key={name}
                className="flex items-center gap-2 rounded-md border border-border/60 bg-card/50 px-2 py-1.5"
              >
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                <span className="min-w-0 truncate text-[10px] text-foreground/85">
                  {name}
                </span>
                <span className="ml-auto font-mono text-[8px] text-muted-foreground">
                  0{index + 1}
                </span>
              </div>
            ))}
          </div>
        </div>

        <TopologyArrow />

        <div className="flex flex-col items-center justify-center gap-1 rounded-lg border border-border/70 bg-card/40 p-3 text-center">
          <Database aria-hidden="true" className="h-4 w-4 text-primary" />
          <span className="text-[8px] uppercase tracking-[0.16em] text-muted-foreground">
            {labels.dataLayer}
          </span>
          <span className="text-[10px] leading-4 text-foreground/80">
            {BACKEND_DATA.join(" · ")}
          </span>
        </div>
      </div>

      <div className="shrink-0 rounded-lg border border-border/70 bg-card/30 p-2">
        <div className="mb-1.5 flex items-center justify-between gap-2 px-1">
          <span className="text-[8px] uppercase tracking-[0.16em] text-muted-foreground">
            {labels.recentRequests}
          </span>
          <span className="flex items-center gap-1 font-mono text-[8px] uppercase tracking-[0.1em] text-primary">
            <span className="h-1 w-1 rounded-full bg-primary" aria-hidden="true" />
            {labels.live}
          </span>
        </div>
        <div className="grid gap-1">
          {BACKEND_REQUESTS.map((request) => (
            <div
              key={`${request.method}-${request.path}`}
              className="flex items-center gap-2 rounded-md border border-border/60 bg-card/40 px-2 py-1"
            >
              <span className="font-mono text-[8px] uppercase text-primary">
                {request.method}
              </span>
              <span className="min-w-0 flex-1 truncate font-mono text-[9px] text-foreground/80">
                {request.path}
              </span>
              <span className="rounded border border-primary/25 bg-primary/10 px-1.5 py-0.5 font-mono text-[8px] text-primary">
                {request.status}
              </span>
              <span className="font-mono text-[8px] text-muted-foreground">
                {request.duration}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>

    <StackChips technologies={service.stack} />
  </div>
);

/* ---------------------------------------------------------------- */
/*  4. Operations — monitoring dashboard (primary, no gradients)    */
/* ---------------------------------------------------------------- */

const OPS_BARS = [38, 62, 46, 74, 58, 88, 66, 92, 72, 60, 84, 70];
const OPS_LINE = [44, 58, 50, 72, 64, 82, 70, 90, 78, 94];

const OpsBarChart = () => {
  const width = 320;
  const height = 120;
  const max = 100;
  const padding = 8;
  const gap = 4;
  const barWidth = (width - padding * 2) / OPS_BARS.length - gap;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      className="h-full w-full"
      aria-hidden="true"
    >
      <g stroke="hsl(var(--border))" strokeWidth="1" strokeDasharray="3 4">
        {[0.25, 0.5, 0.75].map((ratio) => (
          <line
            key={ratio}
            x1={padding}
            x2={width - padding}
            y1={height - ratio * height}
            y2={height - ratio * height}
          />
        ))}
      </g>
      {OPS_BARS.map((value, index) => {
        const barHeight = (value / max) * (height - 12);
        const x = padding + index * (barWidth + gap);
        return (
          <rect
            key={`${value}-${index}`}
            x={x}
            y={height - barHeight}
            width={barWidth}
            height={barHeight}
            rx={1.5}
            className="fill-primary"
          />
        );
      })}
    </svg>
  );
};

const OpsLineChart = () => {
  const width = 320;
  const height = 120;
  const padding = 10;
  const max = 100;
  const points = OPS_LINE.map((value, index) => {
    const x = padding + (index / (OPS_LINE.length - 1)) * (width - padding * 2);
    const y = height - padding - (value / max) * (height - padding * 2);
    return { x, y };
  });
  const path = points
    .map((point, index) => `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`)
    .join(" ");

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      className="h-full w-full"
      aria-hidden="true"
    >
      <g stroke="hsl(var(--border))" strokeWidth="1" strokeDasharray="3 4">
        {[0.25, 0.5, 0.75].map((ratio) => (
          <line
            key={ratio}
            x1={padding}
            x2={width - padding}
            y1={height - ratio * height}
            y2={height - ratio * height}
          />
        ))}
      </g>
      <path
        d={path}
        fill="none"
        strokeWidth={1.75}
        vectorEffect="non-scaling-stroke"
        className="stroke-primary"
      />
      {points.map((point, index) => (
        <circle
          key={index}
          cx={point.x}
          cy={point.y}
          r={1.75}
          vectorEffect="non-scaling-stroke"
          className="fill-primary"
        />
      ))}
    </svg>
  );
};

const OpsStat = ({
  label,
  value,
  sub,
}: {
  label: string;
  value: string;
  sub?: string;
}) => (
  <div className="min-w-0 rounded-lg border border-border/70 bg-card/40 px-2.5 py-2">
    <div className="truncate text-[8px] uppercase tracking-[0.14em] text-muted-foreground">
      {label}
    </div>
    <div className="mt-0.5 flex items-baseline gap-1.5">
      <span className="font-mono text-sm font-semibold text-foreground">{value}</span>
      {sub ? (
        <span className="truncate text-[8px] text-muted-foreground">{sub}</span>
      ) : null}
    </div>
  </div>
);

const OpsChartCard = ({
  title,
  value,
  delta,
  legend,
  note,
  children,
}: {
  title: string;
  value: string;
  delta: string;
  legend: string;
  note: string;
  children: React.ReactNode;
}) => (
  <div
    className="flex min-h-0 flex-col overflow-hidden rounded-lg border border-border/70 bg-card/40 p-2.5"
    title={note}
  >
    <div className="flex shrink-0 items-center justify-between gap-2">
      <span className="text-[8px] uppercase tracking-[0.16em] text-muted-foreground">
        {title}
      </span>
      <span className="font-mono text-[8px] uppercase tracking-[0.1em] text-muted-foreground">
        {legend}
      </span>
    </div>
    <div className="mt-0.5 flex shrink-0 items-baseline gap-2">
      <span className="font-mono text-sm font-semibold text-foreground">
        {value}
      </span>
      <span className="font-mono text-[8px] text-primary">{delta}</span>
    </div>
    <div className="mt-1.5 min-h-0 flex-1">{children}</div>
  </div>
);

const OperationsPreview = ({
  service,
  labels,
  chartNote,
}: PreviewProps & { chartNote: string }) => (
  <div className="flex h-full min-h-0 flex-col">
    <PanelHeader service={service} icon={Monitor} badge={labels.operational} />

    <div className="mt-3 flex min-h-0 flex-1 flex-col gap-2.5">
      <div className="grid shrink-0 grid-cols-2 gap-2 md:grid-cols-4">
        <OpsStat label={labels.checks} value="100%" sub={labels.quiet} />
        <OpsStat label={labels.alerts} value="0" sub={labels.quiet} />
        <OpsStat label={labels.slos} value="2 / 2" />
        <OpsStat label={labels.issues} value="7" sub={labels.open} />
      </div>

      <div className="grid min-h-0 flex-1 gap-2.5 md:grid-cols-2">
        <OpsChartCard
          title={labels.requests}
          value="16,323"
          delta="-16%"
          legend="1/2/3xx"
          note={chartNote}
        >
          <OpsBarChart />
        </OpsChartCard>

        <OpsChartCard
          title={labels.duration}
          value="259 ms"
          delta="-6%"
          legend="avg"
          note={chartNote}
        >
          <OpsLineChart />
        </OpsChartCard>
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
