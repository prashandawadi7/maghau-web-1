"use client";

import { OrderStatusBadge } from "@/components/orders/OrderStatusBadge";
import { Button } from "@/components/ui/Button";
import { useCart } from "@/context/CartContext";
import { paymentMethods } from "@/data/payment-methods";
import type { Order } from "@/types/checkout";
import { motion } from "framer-motion";
import { MapPin, RotateCcw } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export function OrderCard({ order }: { order: Order }) {
  const { addItem } = useCart();
  const router = useRouter();
  const [reordered, setReordered] = useState(false);

  const itemCount = order.items.reduce((sum, l) => sum + l.quantity, 0);
  const payment = paymentMethods.find((p) => p.id === order.paymentMethod);

  function handleReorder() {
    order.items.forEach((line) => addItem(line.product, line.quantity));
    setReordered(true);
    setTimeout(() => router.push("/cart"), 500);
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl border border-border bg-white p-5"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <p className="text-sm font-semibold text-ink">{order.id}</p>
            <OrderStatusBadge status={order.status} />
          </div>
          <p className="mt-1 text-xs text-ink-muted">{formatDate(order.placedAt)}</p>
        </div>
        <p className="text-base font-semibold text-ink">Rs {order.pricing.grandTotal}</p>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-ink-muted">
        <span>
          {itemCount} {itemCount === 1 ? "item" : "items"}
        </span>
        <span className="flex items-center gap-1">
          <MapPin size={12} className="text-brand-600" />
          {order.address.city}, {order.address.district}
        </span>
        <span>{payment?.name ?? "Cash on Delivery"}</span>
      </div>

      <div className="mt-4 flex flex-wrap gap-2.5 border-t border-border pt-4">
        <Button href={`/orders/${order.id}`} variant="secondary" size="md">
          View Details
        </Button>
        <Button
          variant="ghost"
          size="md"
          onClick={handleReorder}
          icon={<RotateCcw size={15} />}
        >
          {reordered ? "Added to cart" : "Reorder"}
        </Button>
      </div>
    </motion.div>
  );
}
