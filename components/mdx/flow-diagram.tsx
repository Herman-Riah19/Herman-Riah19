"use client";

import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { GitBranch } from "lucide-react";
import { cn } from "@/lib/utils";

type NodeType =
  | "start"
  | "end"
  | "step"
  | "decision"
  | "error"
  | "note"
  | "db"
  | "queue"
  | "tool"
  | "event";

type Lane = { id: string; title: string; detail?: string };

type FlowNode = {
  id: string;
  lane: string;
  type: NodeType;
  label: string;
  detail?: string;
  row: number;
};

type Edge = { from: string; to: string; label?: string };

type Parsed = {
  title?: string;
  lanes: Lane[];
  nodes: FlowNode[];
  edges: Edge[];
};

const NODE_TYPES = new Set<string>([
  "start",
  "end",
  "step",
  "decision",
  "error",
  "note",
  "db",
  "queue",
  "tool",
  "event",
]);

const NODE_STYLES: Record<NodeType, string> = {
  start: "rounded-full border-primary/50 bg-primary/15 text-primary",
  end: "rounded-full border-emerald-500/45 bg-emerald-500/10 text-emerald-200",
  step: "rounded-md border-border bg-card text-foreground",
  decision: "border-amber-500/50 bg-amber-500/10 text-amber-100/90",
  error: "rounded-md border-red-500/45 bg-red-500/10 text-red-200",
  note: "rounded-md border-dashed border-border bg-background/60 text-muted-foreground",
  db: "rounded-md border-cyan-500/45 bg-cyan-500/10 text-cyan-100/90",
  queue: "rounded-md border-violet-500/45 bg-violet-500/10 text-violet-100/90",
  tool: "rounded-md border-sky-500/45 bg-sky-500/10 text-sky-100/90",
  event: "rounded-md border-primary/35 bg-primary/5 text-foreground",
};

type Kind = "neutral" | "ok" | "err";

const EDGE_COLORS: Record<Kind, string> = {
  neutral: "#4C7182",
  ok: "#3FA37C",
  err: "#C25A5A",
};

const LABEL_STYLES: Record<Kind, string> = {
  neutral: "text-muted-foreground",
  ok: "text-emerald-300/90",
  err: "text-red-300/90",
};

const ROW_HEIGHT = 104;
const LANE_MIN_WIDTH = 232;
const NODE_MAX_WIDTH = 240;

const parse = (source: string): Parsed => {
  const lanes: Lane[] = [];
  const nodes: FlowNode[] = [];
  const edges: Edge[] = [];
  let title: string | undefined;

  for (const raw of source.replace(/\r/g, "").split("\n")) {
    const line = raw.trim();
    if (!line || line.startsWith("#") || line.startsWith("//")) continue;

    const titleMatch = /^title\s*:\s*(.+)$/i.exec(line);
    if (titleMatch) {
      title = titleMatch[1].trim();
      continue;
    }

    const laneMatch = /^lane\s+([\w-]+)\s*(?::\s*(.*))?$/i.exec(line);
    if (laneMatch) {
      const [head, ...rest] = (laneMatch[2] ?? laneMatch[1]).split("|");
      lanes.push({
        id: laneMatch[1].toLowerCase(),
        title: head.trim() || laneMatch[1],
        detail: rest.join("|").trim() || undefined,
      });
      continue;
    }

    const nodeMatch = /^node\s+([\w-]+)\s+(\w+)\s+([\w-]+)\s+(\d+)\s*:\s*(.+)$/i.exec(line);
    if (nodeMatch) {
      const type = nodeMatch[2].toLowerCase();
      if (!NODE_TYPES.has(type)) continue;
      const laneId = nodeMatch[3].toLowerCase();
      if (!lanes.some((lane) => lane.id === laneId)) {
        lanes.push({ id: laneId, title: laneId });
      }
      const [label, ...rest] = nodeMatch[5].split("|");
      nodes.push({
        id: nodeMatch[1].toLowerCase(),
        lane: laneId,
        type: type as NodeType,
        row: Math.max(1, Number(nodeMatch[4])),
        label: label.trim(),
        detail: rest.join("|").trim() || undefined,
      });
      continue;
    }

    const edgeMatch = /^([\w-]+)\s*->\s*([\w-]+)\s*(?::\s*(.+))?$/.exec(line);
    if (edgeMatch) {
      edges.push({
        from: edgeMatch[1].toLowerCase(),
        to: edgeMatch[2].toLowerCase(),
        label: edgeMatch[3]?.trim() || undefined,
      });
    }
  }

  return { title, lanes, nodes, edges };
};

type Pt = { x: number; y: number };

type Geom = {
  cx: number;
  cy: number;
  top: number;
  bottom: number;
  left: number;
  right: number;
  lane: number;
};

type DrawnEdge = {
  key: string;
  d: string;
  kind: Kind;
  label?: { x: number; y: number; text: string };
};

const edgeKind = (label?: string): Kind => {
  if (!label) return "neutral";
  if (/^(no|non|err|error|ko|échec|echec|fail|invalide?)$/i.test(label)) return "err";
  if (/^(yes|oui|ok|succès|succes|valid|valide)$/i.test(label)) return "ok";
  return "neutral";
};

const roundPath = (points: Pt[], radius = 7) => {
  if (points.length < 2) return "";
  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 1; i < points.length - 1; i += 1) {
    const previous = points[i - 1];
    const current = points[i];
    const next = points[i + 1];
    const inLen = Math.hypot(previous.x - current.x, previous.y - current.y);
    const outLen = Math.hypot(next.x - current.x, next.y - current.y);
    if (!inLen || !outLen) continue;
    const r = Math.min(radius, inLen / 2, outLen / 2);
    const a = {
      x: current.x + ((previous.x - current.x) / inLen) * r,
      y: current.y + ((previous.y - current.y) / inLen) * r,
    };
    const b = {
      x: current.x + ((next.x - current.x) / outLen) * r,
      y: current.y + ((next.y - current.y) / outLen) * r,
    };
    d += ` L ${a.x} ${a.y} Q ${current.x} ${current.y} ${b.x} ${b.y}`;
  }
  const last = points[points.length - 1];
  return `${d} L ${last.x} ${last.y}`;
};

const longestSegmentMidpoint = (points: Pt[]): Pt | undefined => {
  let best: (Pt & { vertical: boolean }) | undefined;
  let bestLength = -1;
  for (let i = 0; i < points.length - 1; i += 1) {
    const a = points[i];
    const b = points[i + 1];
    const length = Math.hypot(b.x - a.x, b.y - a.y);
    if (length > bestLength) {
      bestLength = length;
      best = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, vertical: Math.abs(b.x - a.x) < 1 };
    }
  }
  if (!best) return undefined;
  // A label sitting on a vertical arrow would hide it; move it to the side.
  return best.vertical ? { x: best.x + 28, y: best.y } : best;
};

type Drawing = { width: number; height: number; edges: DrawnEdge[] };

export function FlowDiagram({
  source,
  compact = false,
}: {
  source: string;
  compact?: boolean;
}) {
  const { title, lanes, nodes, edges } = useMemo(() => parse(source), [source]);
  const rowHeight = compact ? 68 : ROW_HEIGHT;
  const laneMinWidth = compact ? 200 : LANE_MIN_WIDTH;
  const nodeMaxWidth = compact ? 190 : NODE_MAX_WIDTH;

  const canvasRef = useRef<HTMLDivElement | null>(null);
  const nodeRefs = useRef(new Map<string, HTMLDivElement>());
  const laneRefs = useRef(new Map<string, HTMLDivElement>());
  const [drawing, setDrawing] = useState<Drawing>({ width: 0, height: 0, edges: [] });

  const rowCount = useMemo(
    () => Math.max(1, ...nodes.map((node) => node.row)),
    [nodes],
  );

  const nodesByLane = useMemo(() => {
    const map = new Map<string, FlowNode[]>();
    for (const lane of lanes) map.set(lane.id, []);
    for (const node of nodes) map.get(node.lane)?.push(node);
    return map;
  }, [lanes, nodes]);

  const useIsomorphicLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

  useIsomorphicLayoutEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const compute = () => {
      const base = canvas.getBoundingClientRect();
      if (!base.width || !base.height) return;

      const laneIndex = new Map(lanes.map((lane, index) => [lane.id, index]));

      const geom = new Map<string, Geom>();
      for (const node of nodes) {
        const el = nodeRefs.current.get(node.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        geom.set(node.id, {
          cx: rect.left - base.left + rect.width / 2,
          cy: rect.top - base.top + rect.height / 2,
          top: rect.top - base.top,
          bottom: rect.top - base.top + rect.height,
          left: rect.left - base.left,
          right: rect.left - base.left + rect.width,
          lane: laneIndex.get(node.lane) ?? 0,
        });
      }

      const laneBounds: { left: number; right: number }[] = [];
      for (const lane of lanes) {
        const el = laneRefs.current.get(lane.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        laneBounds.push({ left: rect.left - base.left, right: rect.left - base.left + rect.width });
      }

      const gapBetween = (a: number, b: number) => {
        const first = laneBounds[Math.min(a, b)];
        const second = laneBounds[Math.max(a, b)];
        if (!first || !second) return undefined;
        return (first.right + second.left) / 2;
      };

      // Several edges can share a gutter; fan them out so lines stay readable.
      const gutterUsage = new Map<number, number>();
      const useGutter = (x: number) => {
        const index = gutterUsage.get(x) ?? 0;
        gutterUsage.set(x, index + 1);
        return x + ((index % 3) - 1) * 6;
      };

      const drawn: DrawnEdge[] = [];

      for (const edge of edges) {
        const from = geom.get(edge.from);
        const to = geom.get(edge.to);
        if (!from || !to) continue;

        const sameRow = Math.abs(to.cy - from.cy) < 26;
        const sameLane = from.lane === to.lane;
        let points: Pt[];

        if (sameLane) {
          if (to.cy > from.cy + 4) {
            points = [
              { x: from.cx, y: from.bottom },
              { x: to.cx, y: to.top - 3 },
            ];
          } else {
            const useRight = from.lane < lanes.length - 1;
            const gap = useRight
              ? gapBetween(from.lane, from.lane + 1)
              : gapBetween(from.lane, from.lane - 1);
            const corridor = gap === undefined ? from.right + 18 : useGutter(gap);
            const exit: Pt = { x: useRight ? from.right : from.left, y: from.cy };
            const enter: Pt = { x: useRight ? to.right : to.left, y: to.cy };
            points = [
              exit,
              { x: corridor, y: exit.y },
              { x: corridor, y: enter.y },
              enter,
            ];
          }
        } else if (sameRow) {
          const dir = to.cx > from.cx ? 1 : -1;
          points = [
            { x: dir > 0 ? from.right : from.left, y: from.cy },
            { x: dir > 0 ? to.left : to.right, y: to.cy },
          ];
        } else if (to.cy > from.cy) {
          // Route through the middle of the vertical gap so the elbow never
          // overshoots the target and doubles back on itself.
          const drop =
            to.top > from.bottom
              ? from.bottom + (to.top - from.bottom) / 2
              : from.bottom + 20;
          points = [
            { x: from.cx, y: from.bottom },
            { x: from.cx, y: drop },
            { x: to.cx, y: drop },
            { x: to.cx, y: to.top - 3 },
          ];
        } else {
          const dir = to.cx < from.cx ? -1 : 1;
          const gap = gapBetween(from.lane, from.lane + dir);
          const corridor = gap === undefined ? from.cx : useGutter(gap);
          const exit: Pt = { x: dir < 0 ? from.left : from.right, y: from.cy };
          const enter: Pt = { x: dir < 0 ? to.right : to.left, y: to.cy };
          points = [
            exit,
            { x: corridor, y: exit.y },
            { x: corridor, y: enter.y },
            enter,
          ];
        }

        const kind = edgeKind(edge.label);
        const midpoint = longestSegmentMidpoint(points);
        drawn.push({
          key: `${edge.from}->${edge.to}`,
          d: roundPath(points),
          kind,
          label:
            edge.label && midpoint
              ? { x: midpoint.x, y: midpoint.y, text: edge.label }
              : undefined,
        });
      }

      setDrawing({ width: base.width, height: base.height, edges: drawn });
    };

    compute();

    const observer = new ResizeObserver(() => compute());
    observer.observe(canvas);
    const fonts = (document as Document & { fonts?: FontFaceSet }).fonts;
    fonts?.ready.then(compute).catch(() => undefined);

    return () => observer.disconnect();
  }, [edges, lanes, nodes, source]);

  if (!nodes.length) return null;

  return (
    <figure
      className={cn(
        "overflow-hidden rounded-xl border border-border bg-card/30",
        compact ? "my-0 border-0 bg-transparent" : "my-6",
      )}
    >
      {!compact ? (
        <div className="flex items-center gap-2 border-b border-border bg-muted/20 px-4 py-2.5">
          <span className="flex h-6 w-6 items-center justify-center rounded-md border border-primary/30 bg-primary/10 text-primary">
            <GitBranch className="h-3.5 w-3.5" />
          </span>
          <span className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">Flow</span>
          {title ? <span className="ml-auto text-xs text-foreground/80">{title}</span> : null}
        </div>
      ) : null}

      <div className="overflow-x-auto">
        <div
          ref={canvasRef}
          className="relative mx-auto"
          style={{
            width: "100%",
            maxWidth: lanes.length === 1 ? 420 : undefined,
            minWidth: lanes.length * laneMinWidth,
          }}
        >
          <svg
            aria-hidden
            className="pointer-events-none absolute inset-0 z-0"
            width={drawing.width}
            height={drawing.height}
            viewBox={`0 0 ${drawing.width} ${drawing.height}`}
          >
            <defs>
              {(Object.keys(EDGE_COLORS) as Kind[]).map((kind) => (
                <marker
                  key={kind}
                  id={`flow-arrow-${kind}`}
                  markerWidth="7"
                  markerHeight="7"
                  refX="6"
                  refY="3.5"
                  orient="auto"
                >
                  <path d="M 0 0 L 7 3.5 L 0 7 z" fill={EDGE_COLORS[kind]} />
                </marker>
              ))}
            </defs>
            {drawing.edges.map((edge) => (
              <path
                key={edge.key}
                d={edge.d}
                fill="none"
                stroke={EDGE_COLORS[edge.kind]}
                strokeWidth={1.2}
                strokeLinecap="round"
                markerEnd={`url(#flow-arrow-${edge.kind})`}
              />
            ))}
          </svg>

          <div
            className="relative z-10 grid"
            style={{ gridTemplateColumns: `repeat(${Math.max(lanes.length, 1)}, minmax(0, 1fr))` }}
          >
            {lanes.map((lane, laneIndex) => (
              <div
                key={lane.id}
                ref={(el) => {
                  if (el) laneRefs.current.set(lane.id, el);
                  else laneRefs.current.delete(lane.id);
                }}
                className={cn(
                  "flex flex-col",
                  laneIndex < lanes.length - 1 && "border-r border-border/50",
                )}
              >
                <div className="border-b border-border/60 bg-muted/15 px-3 py-2 text-center">
                  <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-foreground/75">
                    {lane.title}
                  </p>
                  {lane.detail ? (
                    <p className="mt-0.5 text-[10px] leading-4 text-muted-foreground">{lane.detail}</p>
                  ) : null}
                </div>

                <div
                  className="relative"
                  style={{ height: rowCount * rowHeight + 28 }}
                >
                  {(nodesByLane.get(lane.id) ?? []).map((node) => (
                    <div
                      key={node.id}
                      ref={(el) => {
                        if (el) nodeRefs.current.set(node.id, el);
                        else nodeRefs.current.delete(node.id);
                      }}
                      className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2"
                      style={{
                        top: (node.row - 0.5) * rowHeight + 16,
                        width: node.type === "decision" ? 136 : "calc(100% - 32px)",
                        maxWidth: node.type === "decision" ? undefined : nodeMaxWidth,
                      }}
                    >
                      <NodeView node={node} />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {drawing.edges.map((edge) =>
            edge.label ? (
              <span
                key={`label-${edge.key}`}
                className={cn(
                  "absolute z-20 -translate-x-1/2 -translate-y-1/2 rounded-full border border-border bg-card px-1.5 py-[1px] text-[9px] uppercase tracking-[0.14em]",
                  LABEL_STYLES[edge.kind],
                )}
                style={{ left: edge.label.x, top: edge.label.y }}
              >
                {edge.label.text}
              </span>
            ) : null,
          )}
        </div>
      </div>
    </figure>
  );
}

function NodeView({ node }: { node: FlowNode }) {
  if (node.type === "decision") {
    return (
      <div className="relative h-[88px] w-[136px]">
        <svg aria-hidden viewBox="0 0 136 88" className="absolute inset-0 h-full w-full">
          <polygon
            points="68,1.5 134.5,44 68,86.5 1.5,44"
            fill="rgba(245, 158, 11, 0.10)"
            stroke="rgba(245, 158, 11, 0.5)"
            strokeWidth="1.2"
          />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center px-4 text-center text-[10.5px] font-medium leading-[1.35] text-amber-100/90">
          {node.label}
        </span>
      </div>
    );
  }

  const isPill = node.type === "start" || node.type === "end";

  return (
    <div
      className={cn(
        "mx-auto w-full border px-2.5 text-center",
        isPill ? "py-[7px]" : "py-2",
        NODE_STYLES[node.type],
      )}
    >
      <p
        className={cn(
          "break-words text-[11.5px] leading-4",
          node.type === "note" ? "font-normal" : "font-medium",
        )}
      >
        {node.label}
      </p>
      {node.detail ? (
        <p className="mt-0.5 break-words text-[10px] leading-3.5 text-muted-foreground">
          {node.detail}
        </p>
      ) : null}
    </div>
  );
}
