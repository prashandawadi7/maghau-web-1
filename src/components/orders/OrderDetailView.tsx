"use client";

import { OrderPriceBreakdown } from "@/components/orders/OrderPriceBreakdown";
import { OrderRatingSummary } from "@/components/orders/OrderRatingSummary";
import { OrderStatusBadge } from "@/components/orders/OrderStatusBadge";
import { RiderCard } from "@/components/orders/RiderCard";
import { TrackingTimeline } from "@/components/orders/TrackingTimeline";
import { ProductImagePlaceholder } from "@/components/product/ProductImagePlaceholder";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { EmptyState } from "@/components/ui/EmptyState";
import { useCart } from "@/context/CartContext";
import { useOrders } from "@/context/OrdersContext";
import { paymentMethods } from "@/data/payment-methods";
import { isCancellable } from "@/lib/order-status";
import type { OrderRating } from "@/types/checkout";
import { Clock, MapPin, PackageX, RotateCcw, Star } from "lucide-react";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { useState } from "react";

// Both dialogs are only ever mounted after a user clicks "Cancel" or
// "Rate Order" — code-splitting them keeps the initial order-detail
// bundle smaller for the common case (just viewing tracking status).
const CancelOrderDialog = dynamic(() =>
  import("@/components/orders/CancelOrderDialog").then((mod) => mod.CancelOrderDialog),
);
const RateOrderDialog = dynamic(() =>
  import("@/components/orders/RateOrderDialog").then((mod) => mod.RateOrderDialog),
);

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export function OrderDetailView({ orderId }: { orderId: string }) {
  const { getOrderById, cancelOrder, rateOrder, isLoading } = useOrders();
  const { addItem } = useCart();
  const router = useRouter();
  const [isCancelOpen, setIsCancelOpen] = useState(false);
  const [isRateOpen, setIsRateOpen] = useState(false);

  const order = getOrderById(orderId);

  if (isLoading) return null; // route-level loading.tsx covers this window

  if (!order) {
    return (
      <Container>
        <EmptyState
          icon={PackageX}
          title="We couldn't find that order"
          description="It may have been removed, or the link is incorrect."
          action={<Button href="/orders">Back to Orders</Button>}
          className="py-24"
        />
      </Container>
    );
  }

  const payment = paymentMethods.find((p) => p.id === order.paymentMethod);

  function handleCancelConfirm(reason: string) {
    cancelOrder(orderId, reason);
    setIsCancelOpen(false);
  }

  function handleRateSubmit(rating: OrderRating) {
    rateOrder(orderId, rating);
    setIsRateOpen(false);
  }

  function handleReorder() {
    order!.items.forEach((line) => addItem(line.product, line.quantity));
    router.push("/cart");
  }

  return (
    <Container className="py-8">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-xl font-semibold text-ink sm:text-2xl">{order.id}</h1>
            <OrderStatusBadge status={order.status} />
          </div>
          <p className="mt-1 text-sm text-ink-muted">Placed {formatDate(order.placedAt)}</p>
        </div>

        <div className="flex gap-2.5">
          <Button variant="secondary" size="md" onClick={handleReorder} icon={<RotateCcw size={15} />}>
            Reorder
          </Button>
          {isCancellable(order.status) && (
            <Button
              variant="ghost"
              size="md"
              onClick={() => setIsCancelOpen(true)}
              className="text-red-600 hover:bg-red-50"
            >
              Cancel Order
            </Button>
          )}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="flex flex-col gap-6 lg:col-span-2">
          {order.status !== "cancelled" && (
            <div className="rounded-2xl border border-border p-5">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold text-ink">Order Tracking</h2>
                {order.status !== "delivered" && (
                  <span className="flex items-center gap-1.5 text-xs font-medium text-brand-700">
                    <Clock size={13} />
                    Est. {order.estimatedDeliveryLabel}
                  </span>
                )}
              </div>
              <div className="mt-5">
                <TrackingTimeline order={order} />
              </div>
            </div>
          )}

          {order.status === "cancelled" && <TrackingTimeline order={order} />}

          {(order.status === "rider_assigned" || order.status === "out_for_delivery") && (
            <RiderCard riderId={order.riderId} />
          )}

          <div className="rounded-2xl border border-border p-5">
            <h2 className="text-sm font-semibold text-ink">
              Items ({order.items.reduce((s, l) => s + l.quantity, 0)})
            </h2>
            <ul className="mt-4 flex flex-col gap-3">
              {order.items.map((line) => (
                <li key={line.product.id} className="flex items-center gap-3">
                  <ProductImagePlaceholder
                    accent={line.product.imageAccent}
                    className="h-12 w-12 shrink-0"
                    iconSize={18}
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-ink">{line.product.name}</p>
                    <p className="text-xs text-ink-muted">
                      Qty {line.quantity} · Rs {line.product.price} each
                    </p>
                    {line.note && (
                      <p className="mt-0.5 text-xs text-ink-muted italic">Note: {line.note}</p>
                    )}
                  </div>
                  <p className="shrink-0 text-sm font-medium text-ink">
                    Rs {line.product.price * line.quantity}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {order.status === "delivered" &&
            (order.rating ? (
              <OrderRatingSummary rating={order.rating} />
            ) : (
              <div className="flex items-center justify-between rounded-2xl border border-border p-5">
                <div>
                  <p className="text-sm font-semibold text-ink">How was your order?</p>
                  <p className="mt-0.5 text-xs text-ink-muted">
                    Your feedback helps us and local stores improve.
                  </p>
                </div>
                <Button size="md" onClick={() => setIsRateOpen(true)} icon={<Star size={15} />}>
                  Rate Order
                </Button>
              </div>
            ))}
        </div>

        <div className="flex flex-col gap-6">
          <div className="rounded-2xl border border-border p-5">
            <h2 className="flex items-center gap-1.5 text-sm font-semibold text-ink">
              <MapPin size={14} className="text-brand-600" />
              Delivery Address
            </h2>
            <div className="mt-2.5 text-sm text-ink-muted">
              <p className="font-medium text-ink">{order.address.fullName}</p>
              <p>{order.address.phone}</p>
              <p className="mt-1">
                {order.address.street}, Ward {order.address.ward}
              </p>
              <p>
                {order.address.city}, {order.address.district}
              </p>
              {order.address.landmark && <p>Landmark: {order.address.landmark}</p>}
            </div>
          </div>

          <div className="rounded-2xl border border-border p-5">
            <h2 className="text-sm font-semibold text-ink">Payment Method</h2>
            <p className="mt-2 text-sm text-ink-muted">{payment?.name ?? "Cash on Delivery"}</p>
          </div>

          <div className="rounded-2xl border border-border p-5">
            <h2 className="mb-3 text-sm font-semibold text-ink">Price Breakdown</h2>
            <OrderPriceBreakdown pricing={order.pricing} />
          </div>
        </div>
      </div>

      <CancelOrderDialog
        orderId={order.id}
        isOpen={isCancelOpen}
        onClose={() => setIsCancelOpen(false)}
        onConfirm={handleCancelConfirm}
      />
      <RateOrderDialog
        isOpen={isRateOpen}
        onClose={() => setIsRateOpen(false)}
        items={order.items}
        onSubmit={handleRateSubmit}
      />
    </Container>
  );
}
