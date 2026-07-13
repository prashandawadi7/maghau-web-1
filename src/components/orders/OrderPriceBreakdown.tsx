import type { PricingBreakdown } from "@/types/checkout";

export function OrderPriceBreakdown({ pricing }: { pricing: PricingBreakdown }) {
  return (
    <div className="flex flex-col gap-2 text-sm">
      <Row label="Subtotal" value={`Rs ${pricing.subtotal}`} />
      {pricing.productSavings > 0 && (
        <Row label="Product savings" value={`- Rs ${pricing.productSavings}`} muted="text-brand-600" />
      )}
      <Row label="Delivery fee" value={pricing.deliveryFee === 0 ? "Free" : `Rs ${pricing.deliveryFee}`} />
      <Row label="Platform fee" value={`Rs ${pricing.platformFee}`} />
      {pricing.couponDiscount > 0 && (
        <Row label="Coupon discount" value={`- Rs ${pricing.couponDiscount}`} muted="text-brand-600" />
      )}
      <Row label="Taxes (placeholder)" value={`Rs ${pricing.tax}`} />
      <div className="mt-2 flex justify-between border-t border-border pt-2 text-base font-semibold text-ink">
        <span>Grand Total</span>
        <span>Rs {pricing.grandTotal}</span>
      </div>
    </div>
  );
}

function Row({ label, value, muted }: { label: string; value: string; muted?: string }) {
  return (
    <div className="flex justify-between text-ink-muted">
      <span>{label}</span>
      <span className={muted}>{value}</span>
    </div>
  );
}
