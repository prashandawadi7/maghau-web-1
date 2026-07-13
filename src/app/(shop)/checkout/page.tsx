import { ComingSoonPage } from "@/components/shared/ComingSoonPage";
import { CreditCard } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Checkout",
  robots: { index: false, follow: false },
};

export default function CheckoutPage() {
  return (
    <ComingSoonPage
      icon={CreditCard}
      title="Checkout is almost ready"
      description="Address selection, delivery scheduling, and payment are still being built. Your cart is saved — check back shortly to complete your order."
      primaryAction={{ label: "Back to Cart", href: "/cart" }}
    />
  );
}
