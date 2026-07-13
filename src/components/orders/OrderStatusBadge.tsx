import { getStatusMeta } from "@/lib/order-status";
import type { OrderStatus } from "@/types/checkout";
import { cn } from "@/lib/utils";

export function OrderStatusBadge({ status, className }: { status: OrderStatus; className?: string }) {
  const meta = getStatusMeta(status);
  const Icon = meta.icon;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold",
        meta.badgeClass,
        className,
      )}
    >
      <Icon size={12} />
      {meta.label}
    </span>
  );
}
