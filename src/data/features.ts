import type { LucideIcon } from "lucide-react";
import { Headphones, Leaf, MapPin, ShieldCheck, Store, Zap } from "lucide-react";

export interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const features: Feature[] = [
  {
    icon: Zap,
    title: "Lightning Fast Delivery",
    description: "Most orders reach your door in under 15 minutes, dispatched the moment you tap checkout.",
  },
  {
    icon: Leaf,
    title: "Fresh Products",
    description: "Produce and daily essentials sourced daily from local stores — nothing sits on our shelves.",
  },
  {
    icon: MapPin,
    title: "Live Order Tracking",
    description: "Watch your rider move on the map in real time, from pack-up to your doorstep.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Payments",
    description: "Pay by card, wallet, or cash on delivery — every transaction is encrypted end to end.",
  },
  {
    icon: Store,
    title: "Trusted Local Stores",
    description: "We partner with vetted neighborhood shops across Bharatpur, not anonymous warehouses.",
  },
  {
    icon: Headphones,
    title: "Customer Support",
    description: "A real person is one tap away in the app, seven days a week, for anything that comes up.",
  },
];
