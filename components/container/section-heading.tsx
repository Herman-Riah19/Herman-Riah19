import type { ReactNode } from "react";
import { Radio, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export interface SectionHeadingStat {
  label: string;
  value: ReactNode;
  indicator?: boolean;
  compact?: boolean;
}

interface SectionHeadingProps {
  eyebrow: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  icon?: LucideIcon;
  stats?: SectionHeadingStat[];
  titleAs?: "h1" | "h2" | "h3";
  size?: "section" | "display";
  titleTestId?: string;
  descriptionTestId?: string;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  icon: Icon = Radio,
  stats,
  titleAs: Heading = "h2",
  size = "section",
  titleTestId,
  descriptionTestId,
  className,
}: SectionHeadingProps) {
  const hasStats = Boolean(stats?.length);

  return (
    <header
      className={cn(
        "mb-10 grid border-y border-border",
        hasStats && "md:grid-cols-[minmax(0,1fr)_220px]",
        className,
      )}
    >
      <div className="py-7 sm:py-8 md:pr-10">
        <div className="mb-4 flex items-center gap-3 text-[10px] uppercase tracking-[0.28em] text-primary">
          <Icon aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
          <span>{eyebrow}</span>
        </div>
        <Heading
          className={cn(
            "text-balance font-serif leading-[0.98] tracking-[-0.035em] text-foreground",
            size === "display"
              ? "text-4xl sm:text-5xl md:text-6xl lg:text-7xl"
              : "text-3xl sm:text-4xl",
          )}
          data-testid={titleTestId}
        >
          {title}
        </Heading>
        {description && (
          <p
            className="mt-4 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base"
            data-testid={descriptionTestId}
          >
            {description}
          </p>
        )}
      </div>

      {hasStats && (
        <div
          className={cn(
            "grid border-t border-border divide-x divide-border md:grid-cols-1 md:divide-x-0 md:divide-y md:border-l md:border-t-0",
            stats?.length === 1 ? "grid-cols-1" : "grid-cols-2",
          )}
        >
          {stats?.map((stat) => (
            <div key={stat.label} className="p-4 sm:p-5">
              <div className="text-[9px] uppercase tracking-[0.22em] text-muted-foreground">
                {stat.label}
              </div>
              <div
                className={cn(
                  "mt-2 flex items-center gap-2 text-foreground",
                  stat.indicator
                    ? "text-xs font-semibold uppercase tracking-wider"
                    : stat.compact
                      ? "text-xs leading-relaxed"
                      : "font-serif text-3xl text-primary tabular-nums",
                )}
              >
                {stat.indicator && (
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                  />
                )}
                {stat.value}
              </div>
            </div>
          ))}
        </div>
      )}
    </header>
  );
}
