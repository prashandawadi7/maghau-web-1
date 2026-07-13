"use client";

import { OrderCard } from "@/components/orders/OrderCard";
import { OrderFilterTabs, type OrderFilter } from "@/components/orders/OrderFilterTabs";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { Skeleton } from "@/components/ui/Skeleton";
import { useOrders } from "@/context/OrdersContext";
import { AnimatePresence, motion } from "framer-motion";
import { PackageSearch, Search, X } from "lucide-react";
import { useMemo, useState } from "react";

function matchesFilter(status: string, filter: OrderFilter) {
  if (filter === "all") return true;
  if (filter === "active") return status !== "delivered" && status !== "cancelled";
  return status === filter;
}

export function OrderHistoryList() {
  const { orders, isLoading } = useOrders();
  const [filter, setFilter] = useState<OrderFilter>("all");
  const [query, setQuery] = useState("");

  const counts: Record<OrderFilter, number> = {
    all: orders.length,
    active: orders.filter((o) => o.status !== "delivered" && o.status !== "cancelled").length,
    delivered: orders.filter((o) => o.status === "delivered").length,
    cancelled: orders.filter((o) => o.status === "cancelled").length,
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return orders
      .filter((o) => matchesFilter(o.status, filter))
      .filter((o) => {
        if (!q) return true;
        const idMatch = o.id.toLowerCase().includes(q);
        const productMatch = o.items.some((l) => l.product.name.toLowerCase().includes(q));
        return idMatch || productMatch;
      });
  }, [orders, filter, query]);

  if (isLoading) {
    return (
      <div className="flex flex-col gap-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <Skeleton key={i} className="h-40 w-full rounded-2xl" />
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex h-11 items-center gap-2 rounded-full border border-border bg-brand-50/40 px-4">
        <Search size={16} className="shrink-0 text-ink-muted" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by order ID or product name"
          aria-label="Search orders"
          className="h-full w-full bg-transparent text-sm text-ink placeholder:text-ink-muted focus:outline-none"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear search"
            className="shrink-0 text-ink-muted hover:text-ink"
          >
            <X size={15} />
          </button>
        )}
      </div>

      <OrderFilterTabs value={filter} onChange={setFilter} counts={counts} />

      {filtered.length === 0 ? (
        <EmptyState
          icon={PackageSearch}
          title={query ? "No matching orders" : "No orders here yet"}
          description={
            query
              ? "Try a different order ID or product name."
              : "Orders you place will show up here."
          }
          action={!query && <Button href="/dashboard">Start Shopping</Button>}
        />
      ) : (
        <div className="flex flex-col gap-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((order) => (
              <motion.div key={order.id} exit={{ opacity: 0, height: 0 }}>
                <OrderCard order={order} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
