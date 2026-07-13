import { products } from "@/data/products";
import type { CartLine } from "@/context/CartContext";
import type { Address, Order, OrderStatus, OrderStatusEvent } from "@/types/checkout";
import { ORDER_STEPS } from "@/lib/order-status";
import { calculatePricing } from "@/lib/pricing";

const homeAddress: Address = {
  id: "addr-1",
  label: "Home",
  fullName: "Aayush Sharma",
  phone: "+977 981-2345678",
  province: "Bagmati Province",
  district: "Chitwan",
  city: "Bharatpur",
  ward: "10",
  street: "Narayangarh Rd, near Bus Park",
  landmark: "Opposite City Center Mall",
  isDefault: true,
};

const officeAddress: Address = {
  id: "addr-2",
  label: "Work",
  fullName: "Aayush Sharma",
  phone: "+977 981-2345678",
  province: "Bagmati Province",
  district: "Chitwan",
  city: "Bharatpur",
  ward: "5",
  street: "Pulchowk Business Complex, 2nd Floor",
  landmark: "Next to Nabil Bank",
  isDefault: false,
};

function lines(...specs: [string, number][]): CartLine[] {
  return specs.map(([slug, quantity]) => {
    const product = products.find((p) => p.slug === slug);
    if (!product) throw new Error(`Unknown product slug in mock order data: ${slug}`);
    return { product, quantity };
  });
}

/** Builds a realistic statusHistory: every step up to `finalStatus`, timestamped backward from `placedAt`. */
function buildHistory(placedAt: Date, finalStatus: OrderStatus): OrderStatusEvent[] {
  if (finalStatus === "cancelled") {
    return [
      { status: "placed", at: placedAt.toISOString() },
      {
        status: "cancelled",
        at: new Date(placedAt.getTime() + 6 * 60 * 1000).toISOString(),
      },
    ];
  }

  const finalIndex = ORDER_STEPS.findIndex((s) => s.status === finalStatus);
  const stepGapMinutes = 7;
  return ORDER_STEPS.slice(0, finalIndex + 1).map((step, i) => ({
    status: step.status,
    at: new Date(placedAt.getTime() + i * stepGapMinutes * 60 * 1000).toISOString(),
  }));
}

function hoursAgo(h: number): Date {
  return new Date(Date.now() - h * 60 * 60 * 1000);
}
function daysAgo(d: number): Date {
  return hoursAgo(d * 24);
}

interface MockOrderSpec {
  id: string;
  placedAt: Date;
  items: CartLine[];
  address: Address;
  status: OrderStatus;
  riderId?: string;
  paymentMethod: Order["paymentMethod"];
  couponCode?: string | null;
  isExpress?: boolean;
  cancellationReason?: string;
  rating?: Order["rating"];
}

function buildOrder(spec: MockOrderSpec): Order {
  const pricing = calculatePricing(spec.items, { isExpress: spec.isExpress ?? false });
  const statusHistory = buildHistory(spec.placedAt, spec.status);

  return {
    id: spec.id,
    placedAt: spec.placedAt.toISOString(),
    items: spec.items,
    address: spec.address,
    deliveryMode: spec.isExpress ? "express" : "scheduled",
    slot: null,
    paymentMethod: spec.paymentMethod,
    couponCode: spec.couponCode ?? null,
    pricing,
    estimatedDeliveryLabel: spec.isExpress ? "15–20 min" : "Today, 4:00 PM – 6:00 PM",
    status: spec.status,
    statusHistory,
    riderId: spec.riderId,
    cancellationReason: spec.cancellationReason,
    rating: spec.rating,
  };
}

export const mockOrders: Order[] = [
  buildOrder({
    id: "MGH-7F3K9C",
    placedAt: hoursAgo(0.3),
    items: lines(["wai-wai-noodles", 3], ["coca-cola", 2], ["lays-classic", 4]),
    address: homeAddress,
    status: "out_for_delivery",
    riderId: "r1",
    paymentMethod: "cod",
    isExpress: true,
  }),
  buildOrder({
    id: "MGH-4D8H2Q",
    placedAt: hoursAgo(1.2),
    items: lines(["basmati-rice", 1], ["everest-tea", 1], ["amul-toned-milk", 2]),
    address: homeAddress,
    status: "packing",
    paymentMethod: "cod",
  }),
  buildOrder({
    id: "MGH-9K2M5T",
    placedAt: hoursAgo(0.1),
    items: lines(["farm-fresh-eggs", 1], ["fresh-banana", 1]),
    address: officeAddress,
    status: "confirmed",
    paymentMethod: "cod",
  }),
  buildOrder({
    id: "MGH-2R7X4L",
    placedAt: daysAgo(2),
    items: lines(["dove-shampoo", 1], ["nivea-lotion", 1], ["harpic-toilet-cleaner", 1]),
    address: homeAddress,
    status: "delivered",
    riderId: "r2",
    paymentMethod: "cod",
    rating: {
      orderRating: 5,
      deliveryRating: 5,
      review: "Super fast delivery, everything was well packed!",
      productFeedback: [
        { productId: products.find((p) => p.slug === "dove-shampoo")!.id, liked: true },
        { productId: products.find((p) => p.slug === "nivea-lotion")!.id, liked: true },
      ],
      ratedAt: daysAgo(2).toISOString(),
    },
  }),
  buildOrder({
    id: "MGH-5V1P8N",
    placedAt: daysAgo(5),
    items: lines(["frozen-french-fries", 2], ["real-fruit-juice", 3]),
    address: homeAddress,
    status: "delivered",
    riderId: "r3",
    paymentMethod: "cod",
  }),
  buildOrder({
    id: "MGH-3B6W0Z",
    placedAt: daysAgo(7),
    items: lines(["pampers-diapers", 1], ["cerelac-baby-food", 2]),
    address: officeAddress,
    status: "cancelled",
    paymentMethod: "cod",
    cancellationReason: "Ordered by mistake",
  }),
];
