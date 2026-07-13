import type { Coupon } from "@/types/checkout";

/**
 * Placeholder coupon catalog. Once a `coupons` table exists, `validateCoupon`
 * below becomes a Supabase lookup instead of an array scan — callers don't
 * need to change.
 */
export const coupons: Coupon[] = [
  {
    code: "WELCOME10",
    description: "10% off your order",
    type: "percent",
    value: 10,
    minOrderValue: 300,
  },
  {
    code: "FLAT100",
    description: "Flat Rs 100 off",
    type: "flat",
    value: 100,
    minOrderValue: 800,
  },
  {
    code: "FREESHIP",
    description: "Free delivery on this order",
    type: "free-delivery",
    value: 0,
    minOrderValue: 200,
  },
];

export interface CouponValidationResult {
  valid: boolean;
  message: string;
  coupon?: Coupon;
}

export function validateCoupon(code: string, subtotal: number): CouponValidationResult {
  const normalized = code.trim().toUpperCase();
  if (!normalized) {
    return { valid: false, message: "Enter a coupon code." };
  }

  const coupon = coupons.find((c) => c.code === normalized);
  if (!coupon) {
    return { valid: false, message: "This coupon code isn't valid." };
  }

  if (subtotal < coupon.minOrderValue) {
    return {
      valid: false,
      message: `Add Rs ${coupon.minOrderValue - subtotal} more to use this coupon.`,
    };
  }

  return { valid: true, message: coupon.description, coupon };
}
