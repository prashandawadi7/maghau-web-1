import { mockOrders } from "@/data/orders";
import type { Order, OrderRating, OrderStatus } from "@/types/checkout";

const ORDERS_KEY = "maghau:orders";

/** Generates a human-friendly order ID, e.g. "MGH-7F3K9C". */
export function generateOrderId(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // no ambiguous 0/O/1/I
  let suffix = "";
  for (let i = 0; i < 6; i++) {
    suffix += chars[Math.floor(Math.random() * chars.length)];
  }
  return `MGH-${suffix}`;
}

/**
 * Order persistence, backed by localStorage and seeded with placeholder
 * order history on first load. Once a real `orders` table/API exists,
 * these functions become Supabase calls — callers (order history page,
 * order detail page, checkout) don't need to change shape.
 */
export function getAllOrders(): Order[] {
  try {
    const raw = localStorage.getItem(ORDERS_KEY);
    if (raw) return JSON.parse(raw);
    // First visit: seed with placeholder order history so the order
    // management UI has something realistic to show immediately.
    localStorage.setItem(ORDERS_KEY, JSON.stringify(mockOrders));
    return mockOrders;
  } catch {
    return mockOrders;
  }
}

export function getOrder(orderId: string): Order | null {
  return getAllOrders().find((o) => o.id === orderId) ?? null;
}

/** Prepends a newly placed order (used by the checkout flow once built). */
export function saveOrder(order: Order): void {
  try {
    const existing = getAllOrders();
    localStorage.setItem(ORDERS_KEY, JSON.stringify([order, ...existing]));
  } catch {
    // Storage unavailable (private browsing, quota, etc.) — order still
    // shows on the immediate post-checkout success screen via router
    // state, it just won't persist into order history.
  }
}

function updateOrder(orderId: string, updater: (order: Order) => Order): Order | null {
  try {
    const orders = getAllOrders();
    let updated: Order | null = null;
    const next = orders.map((o) => {
      if (o.id !== orderId) return o;
      updated = updater(o);
      return updated;
    });
    localStorage.setItem(ORDERS_KEY, JSON.stringify(next));
    return updated;
  } catch {
    return null;
  }
}

export function cancelOrder(orderId: string, reason: string): Order | null {
  return updateOrder(orderId, (order) => ({
    ...order,
    status: "cancelled" as OrderStatus,
    cancellationReason: reason,
    statusHistory: [...order.statusHistory, { status: "cancelled", at: new Date().toISOString() }],
  }));
}

export function rateOrder(orderId: string, rating: OrderRating): Order | null {
  return updateOrder(orderId, (order) => ({ ...order, rating }));
}
