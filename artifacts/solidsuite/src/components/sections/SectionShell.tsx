import * as React from "react";

import { cn } from "@/lib/utils";

export type SectionShellVariant = "default" | "muted" | "elevated";

export interface SectionShellProps extends React.HTMLAttributes<HTMLElement> {
  variant?: SectionShellVariant;
  showGrid?: boolean;
  as?: "section" | "div";
}

const variantClass: Record<SectionShellVariant, string> = {
  default: "bg-background",
  muted: "bg-muted/20 dark:bg-muted/10",
  elevated:
    "bg-gradient-to-b from-muted/25 via-background to-muted/15 dark:from-muted/15 dark:via-background dark:to-muted/10",
};

export function SectionShell({
  variant = "default",
  showGrid = true,
  className,
  children,
  as: Comp = "section",
  ...props
}: SectionShellProps) {
  return (
    <Comp
      className={cn(
        "relative overflow-hidden border-b border-border/50 py-24 md:py-28 lg:py-32",
        variantClass[variant],
        className
      )}
      {...props}
    >
      {showGrid && (
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.35] dark:opacity-[0.2]"
          aria-hidden
          style={{
            backgroundImage: `
              linear-gradient(to right, hsl(var(--border) / 0.35) 1px, transparent 1px),
              linear-gradient(to bottom, hsl(var(--border) / 0.35) 1px, transparent 1px)
            `,
            backgroundSize: "56px 56px",
          }}
        />
      )}
      <div
        className="pointer-events-none absolute -top-24 right-[10%] h-72 w-72 rounded-full bg-primary/10 blur-3xl dark:bg-primary/15"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -bottom-24 left-[8%] h-72 w-72 rounded-full bg-accent/10 blur-3xl dark:bg-accent/15"
        aria-hidden
      />
      <div className="relative z-10">{children}</div>
    </Comp>
  );
}
