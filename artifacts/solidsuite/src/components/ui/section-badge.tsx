import * as React from "react"

import { cn } from "@/lib/utils"

export interface SectionBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {}

function SectionBadge({ className, children, ...props }: SectionBadgeProps) {
  return (
    <span
      className={cn(
        "relative inline-block px-3.5 py-1.5 text-[14px] font-semibold tracking-wider text-foreground",
        className
      )}
      {...props}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-0 h-2.5 w-2.5 border-b-2 border-l-2 border-primary"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute right-0 top-0 h-2.5 w-2.5 border-r-2 border-t-2 border-primary"
      />
      <span className="relative z-[1] inline-flex items-center gap-1.5">{children}</span>
    </span>
  )
}

export { SectionBadge }
