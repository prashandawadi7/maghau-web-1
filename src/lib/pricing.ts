import type { CartLine } from "@/context/CartContext";
import type { Coupon, PricingBreakdown } from "@/types/checkout";

/** Orders at or above this subtotal get free standard delivery. */
export const FREE_DELIVERY_THRESHOLD = 500;
export const STANDARD_DELIVERY_FEE = 49;
export const EXPRESS_DELIVERY_FEE = 79;
export const PLATFORM_FEE = 15;

/**
 * Computes the full price breakdown for a set of cart lines. Both the
 * cart page (before checkout) and the checkout sidebar (during checkout)
 * call this same function, so "subtotal" and "grand total" can never
 * disagree between the two screens.
 *
 * Note: `product.price` is already the current/discounted price, so
 * `productSavings` is informational ("you saved Rs X") — it is not
 * subtracted again from the total.
 */
export function calculatePricing(
  lines: CartLine[],
  options: { coupon?: Coupon | null; isExpress?: boolean } = {},
): PricingBreakdown {
  const { coupon = null, isExpress = false } = options;

  const subtotal = lines.reduce((sum, l) => sum + l.product.price * l.quantity, 0);
  const productSavings = lines.reduce(
    (sum, l) => sum + ((l.product.originalPrice ?? l.product.price) - l.product.price) * l.quantity,
    0,
  );

  const baseDeliveryFee = isExpress ? EXPRESS_DELIVERY_FEE : STANDARD_DELIVERY_FEE;
  const qualifiesForFreeDelivery = subtotal >= FREE_DELIVERY_THRESHOLD && !isExpress;
  let deliveryFee = qualifiesForFreeDelivery ? 0 : baseDeliveryFee;

  const platformFee = lines.length > 0 ? PLATFORM_FEE : 0;

  // Tax placeholder — MAGHAU doesn't have VAT logic wired up yet; shown
  // as an explicit Rs 0 line so the checkout UI is honest about what
  // isn't calculated yet, rather than omitting the line entirely.
  const tax = 0;

  let couponDiscount = 0;
  if (coupon && subtotal >= coupon.minOrderValue) {
    if (coupon.type === "percent") {
      couponDiscount = Math.round((subtotal * coupon.value) / 100);
    } else if (coupon.type === "flat") {
      couponDiscount = Math.min(coupon.value, subtotal);
    } else if (coupon.type === "free-delivery") {
      couponDiscount = deliveryFee;
      deliveryFee = 0;
    }
  }

  const grandTotal = Math.max(0, subtotal + deliveryFee + platformFee + tax - couponDiscount);

  return { subtotal, productSavings, deliveryFee, platformFee, couponDiscount, tax, grandTotal };
}
