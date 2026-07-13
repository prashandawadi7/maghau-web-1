"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export type OrderFilter = "all" | "active" | "delivered" | "cancelled";

const tabs: { id: OrderFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "active", label: "Active" },
  { id: "delivered", label: "Delivered" },
  { id: "cancelled", label: "Cancelled" },
];

interface OrderFilterTabsProps {
  value: OrderFilter;
  onChange: (filter: OrderFilter) => void;
  counts: Record<OrderFilter, number>;
}

export function OrderFilterTabs({ value, onChange, counts }: OrderFilterTabsProps) {
  return (
    <div className="flex gap-1.5 overflow-x-auto">
      {tabs.map((tab) => {
        const active = tab.id === value;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChange(tab.id)}
            className={cn(
              "relative shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors",
              active ? "text-white" : "text-ink-muted hover:text-ink",
            )}
          >
            {active && (
              <motion.span
                layoutId="order-filter-pill"
                className="absolute inset-0 rounded-full bg-brand-600"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative">
              {tab.label} ({counts[tab.id]})
            </span>
          </button>
        );
      })}
    </div>
  );
}
