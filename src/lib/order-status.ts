import type { OrderStatus } from "@/types/checkout";
import {
  Ban,
  Box,
  CheckCircle2,
  ClipboardCheck,
  PackageCheck,
  PartyPopper,
  ShoppingBag,
  Truck,
  type LucideIcon,
} from "lucide-react";

/** The seven forward-moving tracking steps, in order. "cancelled" is a separate terminal branch, not part of this sequence. */
export const ORDER_STEPS: { status: OrderStatus; label: string; icon: LucideIcon }[] = [
  { status: "placed", label: "Order Placed", icon: ShoppingBag },
  { status: "confirmed", label: "Order Confirmed", icon: ClipboardCheck },
  { status: "packing", label: "Packing", icon: Box },
  { status: "ready_for_pickup", label: "Ready for Pickup", icon: PackageCheck },
  { status: "rider_assigned", label: "Rider Assigned", icon: CheckCircle2 },
  { status: "out_for_delivery", label: "Out for Delivery", icon: Truck },
  { status: "delivered", label: "Delivered", icon: PartyPopper },
];

export function getStepIndex(status: OrderStatus): number {
  return ORDER_STEPS.findIndex((s) => s.status === status);
}

/** Orders can only be cancelled while still "placed" or "confirmed" — once packing starts, the store has already begun fulfilling it. */
export function isCancellable(status: OrderStatus): boolean {
  return status === "placed" || status === "confirmed";
}

export function isActive(status: OrderStatus): boolean {
  return status !== "delivered" && status !== "cancelled";
}

interface StatusMeta {
  label: string;
  badgeClass: string;
  icon: LucideIcon;
}

export function getStatusMeta(status: OrderStatus): StatusMeta {
  if (status === "cancelled") {
    return { label: "Cancelled", badgeClass: "bg-red-50 text-red-600", icon: Ban };
  }
  if (status === "delivered") {
    return { label: "Delivered", badgeClass: "bg-brand-50 text-brand-700", icon: PartyPopper };
  }
  const step = ORDER_STEPS.find((s) => s.status === status);
  return {
    label: step?.label ?? "Processing",
    badgeClass: "bg-amber-50 text-amber-700",
    icon: step?.icon ?? Box,
  };
}
