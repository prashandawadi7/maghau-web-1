import type { LucideIcon } from "lucide-react";
import type { CartLine } from "@/context/CartContext";

export type AddressLabel = "Home" | "Work" | "Other";

export interface Address {
  id: string;
  label: AddressLabel;
  fullName: string;
  phone: string;
  province: string;
  district: string;
  city: string;
  ward: string;
  street: string;
  landmark?: string;
  isDefault: boolean;
}

export type DeliveryMode = "express" | "scheduled";

export interface DeliverySlot {
  id: string;
  dayLabel: string; // "Today" | "Tomorrow" | weekday name
  timeLabel: string; // "4:00 PM - 6:00 PM"
  isoDate: string;
}

export type PaymentMethodId = "cod" | "esewa" | "khalti" | "fonepay" | "card";

export interface PaymentMethodOption {
  id: PaymentMethodId;
  name: string;
  description: string;
  available: boolean;
  icon: LucideIcon;
}

/**
 * The seven fulfillment stages an order moves through, in order, plus a
 * terminal "cancelled" state that can only be reached before "packing"
 * begins (see lib/order-status.ts's isCancellable).
 */
export type OrderStatus =
  | "placed"
  | "confirmed"
  | "packing"
  | "ready_for_pickup"
  | "rider_assigned"
  | "out_for_delivery"
  | "delivered"
  | "cancelled";

export interface OrderStatusEvent {
  status: OrderStatus;
  at: string; // ISO timestamp
}

export interface Rider {
  id: string;
  name: string;
  phone: string;
  initials: string; // used for the placeholder avatar
  rating: number;
}

export interface ProductFeedback {
  productId: string;
  liked: boolean;
}

export interface OrderRating {
  orderRating: number; // 1–5
  deliveryRating: number; // 1–5
  review?: string;
  productFeedback: ProductFeedback[];
  ratedAt: string;
}

export type CouponType = "percent" | "flat" | "free-delivery";

export interface Coupon {
  code: string;
  description: string;
  type: CouponType;
  value: number; // percent (0-100) or flat NPR amount; ignored for free-delivery
  minOrderValue: number;
}

export interface PricingBreakdown {
  subtotal: number;
  productSavings: number;
  deliveryFee: number;
  platformFee: number;
  couponDiscount: number;
  tax: number;
  grandTotal: number;
}

export interface Order {
  id: string;
  placedAt: string; // ISO timestamp
  items: CartLine[];
  address: Address;
  deliveryMode: DeliveryMode;
  slot: DeliverySlot | null;
  paymentMethod: PaymentMethodId;
  couponCode: string | null;
  pricing: PricingBreakdown;
  estimatedDeliveryLabel: string;
  status: OrderStatus;
  statusHistory: OrderStatusEvent[];
  riderId?: string;
  cancellationReason?: string;
  rating?: OrderRating;
}
