import { File, FileCode2, FileJson, FileText, Folder, FolderTree } from "lucide-react";
import { cn } from "@/lib/utils";

type TreeRow = {
  name: string;
  description?: string;
  depth: number;
  isDir: boolean;
};

const PREFIXES = ["│   ", "    ", "├── ", "└── ", "│  ", "├─ ", "└─ ", "|-- ", "`-- "];

function parse(source: string): TreeRow[] {
  const rows: TreeRow[] = [];

  for (const raw of source.replace(/\r/g, "").split("\n")) {
    if (!raw.trim()) continue;

    let rest = raw;
    let depth = 0;
    let matched = true;

    while (matched) {
      matched = false;
      for (const prefix of PREFIXES) {
        if (rest.startsWith(prefix)) {
          rest = rest.slice(prefix.length);
          depth += 1;
          matched = true;
          break;
        }
      }
    }

    rest = rest.trimEnd();
    if (!rest) continue;

    const [namePart, ...descParts] = rest.split(/\s{2,}/);
    const name = namePart.trim();
    if (!name) continue;

    rows.push({
      name,
      description: descParts.join(" ").trim() || undefined,
      depth,
      isDir: name.endsWith("/"),
    });
  }

  return rows;
}

function iconFor(row: TreeRow) {
  if (row.isDir) return Folder;
  if (/\.rs$/i.test(row.name)) return FileCode2;
  if (/\.(json|jsonc|toml|ya?ml)$/i.test(row.name)) return FileJson;
  if (/\.(md|mdx|txt)$/i.test(row.name)) return FileText;
  return File;
}

export function FileTree({ source }: { source: string }) {
  const rows = parse(source);
  if (!rows.length) return null;

  return (
    <figure className="my-6 overflow-hidden rounded-xl border border-border bg-card/40">
      <div className="flex items-center gap-2 border-b border-border px-4 py-2.5">
        <FolderTree className="h-3.5 w-3.5 text-primary" />
        <span className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
          Files
        </span>
        <span className="ml-auto text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
          {rows.length} entries
        </span>
      </div>
      <ul className="py-2 font-mono text-[13px]">
        {rows.map((row, index) => {
          const Icon = iconFor(row);
          return (
            <li
              key={`${row.depth}-${row.name}-${index}`}
              className="flex items-baseline gap-2 px-3 py-1 transition-colors hover:bg-muted/30"
              style={{ paddingLeft: 12 + row.depth * 18 }}
            >
              <Icon
                className={cn(
                  "h-4 w-4 shrink-0 translate-y-[2px]",
                  row.isDir ? "text-primary" : "text-muted-foreground",
                )}
              />
              <span
                className={cn(
                  row.isDir ? "font-medium text-foreground" : "text-foreground/85",
                )}
              >
                {row.isDir ? row.name.replace(/\/$/, "") : row.name}
              </span>
              {row.description ? (
                <span className="ml-2 truncate text-[11px] text-muted-foreground">
                  {row.description}
                </span>
              ) : null}
            </li>
          );
        })}
      </ul>
    </figure>
  );
}
