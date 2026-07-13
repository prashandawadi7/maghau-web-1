"use client";

import { getStepIndex, ORDER_STEPS } from "@/lib/order-status";
import { cn } from "@/lib/utils";
import type { Order } from "@/types/checkout";
import { motion } from "framer-motion";
import { Ban } from "lucide-react";

function formatTime(iso: string) {
  return new Date(iso).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
}

export function TrackingTimeline({ order }: { order: Order }) {
  if (order.status === "cancelled") {
    return (
      <div className="flex items-center gap-3 rounded-2xl border border-red-100 bg-red-50 p-5">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-100">
          <Ban size={18} className="text-red-600" />
        </div>
        <div>
          <p className="text-sm font-semibold text-ink">This order was cancelled</p>
          {order.cancellationReason && (
            <p className="mt-0.5 text-xs text-ink-muted">Reason: {order.cancellationReason}</p>
          )}
        </div>
      </div>
    );
  }

  const currentIndex = getStepIndex(order.status);
  const progressPercent = (currentIndex / (ORDER_STEPS.length - 1)) * 100;

  return (
    <div className="relative pl-1">
      {/* Track background */}
      <div className="absolute top-4 bottom-4 left-[19px] w-0.5 bg-border" aria-hidden />
      {/* Track progress */}
      <motion.div
        initial={{ height: 0 }}
        animate={{ height: `${progressPercent}%` }}
        transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
        className="absolute top-4 left-[19px] w-0.5 bg-brand-600"
        aria-hidden
      />

      <ol className="flex flex-col gap-7">
        {ORDER_STEPS.map((step, index) => {
          const isComplete = index <= currentIndex;
          const isCurrent = index === currentIndex;
          const event = order.statusHistory.find((e) => e.status === step.status);
          const Icon = step.icon;

          return (
            <li key={step.status} className="relative flex items-start gap-4">
              <motion.div
                initial={false}
                animate={{
                  scale: isCurrent ? 1.1 : 1,
                  backgroundColor: isComplete ? "#16A34A" : "#FFFFFF",
                }}
                transition={{ duration: 0.3 }}
                className={cn(
                  "relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2",
                  isComplete ? "border-brand-600" : "border-border",
                )}
              >
                <Icon size={17} className={isComplete ? "text-white" : "text-ink-muted"} />
              </motion.div>

              <div className="pt-2">
                <p
                  className={cn(
                    "text-sm font-medium",
                    isComplete ? "text-ink" : "text-ink-muted",
                  )}
                >
                  {step.label}
                </p>
                {event && (
                  <p className="mt-0.5 text-xs text-ink-muted">{formatTime(event.at)}</p>
                )}
                {isCurrent && index < ORDER_STEPS.length - 1 && (
                  <span className="mt-1 inline-block rounded-full bg-brand-50 px-2 py-0.5 text-[11px] font-medium text-brand-700">
                    In progress
                  </span>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
