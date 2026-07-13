"use client";

import {
  cancelOrder as cancelOrderInStorage,
  getAllOrders,
  rateOrder as rateOrderInStorage,
} from "@/lib/orders";
import type { Order, OrderRating } from "@/types/checkout";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

interface OrdersContextValue {
  orders: Order[];
  isLoading: boolean;
  getOrderById: (id: string) => Order | undefined;
  cancelOrder: (id: string, reason: string) => void;
  rateOrder: (id: string, rating: OrderRating) => void;
}

const OrdersContext = createContext<OrdersContextValue | null>(null);

/**
 * Reactive wrapper around lib/orders.ts. Components read `orders` from
 * context (so they re-render on change) instead of calling
 * getAllOrders() directly, which would go stale after a cancel/rate
 * mutation elsewhere in the tree.
 */
export function OrdersProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setOrders(getAllOrders());
    setIsLoading(false);
  }, []);

  const getOrderById = useCallback(
    (id: string) => orders.find((o) => o.id === id),
    [orders],
  );

  const cancelOrder = useCallback((id: string, reason: string) => {
    const updated = cancelOrderInStorage(id, reason);
    if (updated) {
      setOrders((prev) => prev.map((o) => (o.id === id ? updated : o)));
    }
  }, []);

  const rateOrder = useCallback((id: string, rating: OrderRating) => {
    const updated = rateOrderInStorage(id, rating);
    if (updated) {
      setOrders((prev) => prev.map((o) => (o.id === id ? updated : o)));
    }
  }, []);

  const value = useMemo(
    () => ({ orders, isLoading, getOrderById, cancelOrder, rateOrder }),
    [orders, isLoading, getOrderById, cancelOrder, rateOrder],
  );

  return <OrdersContext.Provider value={value}>{children}</OrdersContext.Provider>;
}

export function useOrders() {
  const ctx = useContext(OrdersContext);
  if (!ctx) throw new Error("useOrders must be used within an OrdersProvider");
  return ctx;
}
