import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

/**
 * Consistent horizontal max-width + padding wrapper. Every section uses
 * this instead of repeating "mx-auto max-w-7xl px-6" everywhere — change
 * the site's content width once, here, and it applies everywhere.
 */
export function Container({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("mx-auto w-full max-w-7xl px-6 lg:px-8", className)} {...props}>
      {children}
    </div>
  );
}
