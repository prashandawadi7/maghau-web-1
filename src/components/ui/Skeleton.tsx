import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

/**
 * Base shimmer block for loading states. Compose it into shape-specific
 * skeletons (e.g. ProductCardSkeleton) rather than hardcoding pulse
 * classes all over the app.
 */
export function Skeleton({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("animate-shimmer rounded-xl", className)}
      {...props}
    />
  );
}
