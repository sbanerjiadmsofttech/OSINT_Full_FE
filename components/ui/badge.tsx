import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        critical:
          " bg-[var(--critical-bg)] text-[--critical] shadow pb-1 px-4 rounded-full",
        high: " bg-[var(--high-bg)] text-[--high] shadow pb-1 px-4 rounded-full",
        medium:
          " bg-[var(--medium-bg)] text-[--medium] shadow pb-1 px-4 rounded-full",
        low: " bg-[var(--low-bg)] text-[--low] shadow pb-1 px-4 rounded-full",
        default:
          " bg-[var(--theme-card-bg)] text-[--low] shadow pb-1 px-4 rounded-full",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
