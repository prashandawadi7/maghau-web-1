"use client";

import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { AlertTriangle } from "lucide-react";

interface ErrorStateProps {
  title?: string;
  description?: string;
  onRetry?: () => void;
  className?: string;
}

/**
 * Consistent error-state pattern for failed data fetches — distinct from
 * EmptyState (which means "loaded successfully, nothing to show") so
 * users can tell the difference between "no results" and "something
 * broke."
 */
export function ErrorState({
  title = "Something went wrong",
  description = "We couldn't load this right now. Please try again.",
  onRetry,
  className,
}: ErrorStateProps) {
  return (
    <div className={cn("flex flex-col items-center justify-center py-16 text-center", className)}>
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-red-50">
        <AlertTriangle size={24} className="text-red-500" />
      </div>
      <h3 className="mt-4 text-base font-semibold text-ink">{title}</h3>
      <p className="mt-1.5 max-w-xs text-sm text-ink-muted">{description}</p>
      {onRetry && (
        <Button variant="secondary" size="md" onClick={onRetry} className="mt-5">
          Try again
        </Button>
      )}
    </div>
  );
}
