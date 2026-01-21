"use client";

import * as React from "react";
import * as ProgressPrimitive from "@radix-ui/react-progress";

import { cn } from "@/lib/utils";

const Progress = React.forwardRef<
  React.ElementRef<typeof ProgressPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof ProgressPrimitive.Root> & {
    gradient?: string;
  }
>(({ className, value, gradient, ...props }, ref) => (
  <ProgressPrimitive.Root
    ref={ref}
    className={cn(
      "relative h-[6px] w-full overflow-hidden rounded-full bg-[var(--table-border)] ",
      className
    )}
    {...props}
  >
    <ProgressPrimitive.Indicator
      className="h-[6px] w-full flex-1 bg-[--theme-color] transition-all rounded-sm"
      style={{
        transform: `translateX(-${100 - (value || 0)}%)`,
        backgroundColor: props.color || "#fff",
        backgroundImage: gradient ? gradient : "none",
      }}
    />
  </ProgressPrimitive.Root>
));
Progress.displayName = ProgressPrimitive.Root.displayName;

export { Progress };
