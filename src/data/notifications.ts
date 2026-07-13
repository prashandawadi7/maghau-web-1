import type { LucideIcon } from "lucide-react";
import { Bike, Box, CheckCircle2, Gift, PartyPopper, ShieldCheck, Truck } from "lucide-react";

export type NotificationCategory = "promotion" | "order" | "system";

export interface NotificationItem {
  id: string;
  category: NotificationCategory;
  title: string;
  body: string;
  icon: LucideIcon;
  orderId?: string;
  createdAt: string; // ISO timestamp
  read: boolean;
}

function minutesAgo(m: number): string {
  return new Date(Date.now() - m * 60 * 1000).toISOString();
}

/**
 * Static placeholder feed standing in for a real notifications table +
 * realtime channel. Shaped so each item can link back to its order via
 * `orderId`, matching how a real push-notification payload would, and
 * carries a `category` so the notification center can group Promotions
 * / Order updates / System messages.
 */
export const notifications: NotificationItem[] = [
  {
    id: "n1",
    category: "order",
    title: "Your rider is on the way",
    body: "Sujan is out for delivery with order MGH-7F3K9C.",
    icon: Truck,
    orderId: "MGH-7F3K9C",
    createdAt: minutesAgo(4),
    read: false,
  },
  {
    id: "n2",
    category: "order",
    title: "Rider assigned",
    body: "Sujan Thapa has been assigned to deliver order MGH-7F3K9C.",
    icon: Bike,
    orderId: "MGH-7F3K9C",
    createdAt: minutesAgo(12),
    read: false,
  },
  {
    id: "n3",
    category: "promotion",
    title: "10% off your next order",
    body: "Use code WELCOME10 on orders above Rs 300. Valid this week only.",
    icon: Gift,
    createdAt: minutesAgo(30),
    read: false,
  },
  {
    id: "n4",
    category: "order",
    title: "Packing started",
    body: "The store has started packing your order MGH-4D8H2Q.",
    icon: Box,
    orderId: "MGH-4D8H2Q",
    createdAt: minutesAgo(45),
    read: true,
  },
  {
    id: "n5",
    category: "order",
    title: "Order confirmed",
    body: "Your order MGH-9K2M5T has been confirmed by the store.",
    icon: CheckCircle2,
    orderId: "MGH-9K2M5T",
    createdAt: minutesAgo(60),
    read: true,
  },
  {
    id: "n6",
    category: "system",
    title: "Verify your email",
    body: "Verify your email address to keep your account secure and unlock order history sync.",
    icon: ShieldCheck,
    createdAt: minutesAgo(60 * 20),
    read: true,
  },
  {
    id: "n7",
    category: "order",
    title: "Order delivered",
    body: "Your order MGH-2R7X4L was delivered. Enjoy! Don't forget to rate it.",
    icon: PartyPopper,
    orderId: "MGH-2R7X4L",
    createdAt: minutesAgo(60 * 48),
    read: true,
  },
];
