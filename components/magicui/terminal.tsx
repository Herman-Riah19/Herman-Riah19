"use client";

import { cn } from "@/lib/utils";
import { motion, MotionProps } from "motion/react";
import { useEffect, useRef, useState } from "react";

interface AnimatedSpanProps extends MotionProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export const AnimatedSpan = ({
  children,
  delay = 0,
  className,
  ...props
}: AnimatedSpanProps) => (
  <motion.div
    initial={{ opacity: 0, y: -5 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.3, delay: delay / 1000 }}
    className={cn("grid text-sm font-normal tracking-tight", className)}
    {...props}
  >
    {children}
  </motion.div>
);

interface TypingAnimationProps extends MotionProps {
  children: string;
  className?: string;
  duration?: number;
  delay?: number;
  as?: React.ElementType;
}

export const TypingAnimation = ({
  children,
  className,
  duration = 60,
  delay = 0,
  as: Component = "span",
  ...props
}: TypingAnimationProps) => {
  if (typeof children !== "string") {
    throw new Error("TypingAnimation: children must be a string. Received:");
  }

  const MotionComponent = motion.create(Component, {
    forwardMotionProps: true,
  });

  const [displayedText, setDisplayedText] = useState<string>("");
  const [started, setStarted] = useState(false);
  const elementRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const startTimeout = setTimeout(() => {
      setStarted(true);
    }, delay);
    return () => clearTimeout(startTimeout);
  }, [delay]);

  useEffect(() => {
    if (!started) return;

    let i = 0;
    const typingEffect = setInterval(() => {
      if (i < children.length) {
        setDisplayedText(children.substring(0, i + 1));
        i++;
      } else {
        clearInterval(typingEffect);
      }
    }, duration);

    return () => {
      clearInterval(typingEffect);
    };
  }, [children, duration, started]);

  return (
    <MotionComponent
      ref={elementRef}
      className={cn("text-sm font-normal tracking-tight", className)}
      {...props}
    >
      {displayedText}
    </MotionComponent>
  );
};

export interface TerminalProps {
  children: React.ReactNode;
  className?: string;
  contentClassName?: string;
  mode?: "terminal" | "window";
  title?: string;
  status?: string;
}

export const Terminal = ({
  children,
  className,
  contentClassName,
  mode = "terminal",
  title,
  status = "agentic-coding // opencode-env",
}: TerminalProps) => {
  return (
    <div
      className={cn(
        "relative z-0 flex h-full w-full flex-col overflow-hidden rounded-xl border border-border bg-zinc-950 font-mono text-zinc-100 shadow-2xl",
        className,
      )}
    >
      <div className="flex min-w-0 items-center justify-between gap-2 border-b border-zinc-800 bg-zinc-900/80 px-3 py-3 sm:px-4">
        <div className="flex min-w-0 flex-row items-center gap-x-2">
          <div className="h-2.5 w-2.5 rounded-full bg-red-500/80"></div>
          <div className="h-2.5 w-2.5 rounded-full bg-yellow-500/80"></div>
          <div className="h-2.5 w-2.5 rounded-full bg-green-500/80"></div>
          {title && (
            <span className="ml-1 min-w-0 truncate text-[10px] uppercase tracking-widest text-zinc-400 sm:ml-2">
              {title}
            </span>
          )}
        </div>
        {status && (
          <div className="ml-1 flex min-w-0 max-w-[46%] shrink items-center gap-1.5 text-[9px] uppercase tracking-wider text-zinc-400 sm:ml-3 sm:text-[10px] sm:tracking-widest">
            <span
              className={cn(
                "inline-block h-1.5 w-1.5 rounded-full bg-emerald-500",
                mode === "terminal" && "animate-pulse"
              )}
            />
            <span className="min-w-0 truncate">{status}</span>
          </div>
        )}
      </div>
      {mode === "terminal" ? (
        <pre
          className={cn(
            "min-h-0 flex-1 overflow-auto p-4 text-xs leading-relaxed sm:text-sm",
            contentClassName
          )}
        >
          <code className="grid gap-y-1 text-zinc-200">{children}</code>
        </pre>
      ) : (
        <div className={cn("min-h-0 flex-1 overflow-auto", contentClassName)}>
          {children}
        </div>
      )}
    </div>
  );
};
