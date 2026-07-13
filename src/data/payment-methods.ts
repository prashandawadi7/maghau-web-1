import type { PaymentMethodOption } from "@/types/checkout";
import { Banknote, CreditCard, Landmark, Smartphone, Wallet } from "lucide-react";

export const paymentMethods: PaymentMethodOption[] = [
  {
    id: "cod",
    name: "Cash on Delivery",
    description: "Pay with cash when your order arrives",
    available: true,
    icon: Banknote,
  },
  {
    id: "esewa",
    name: "eSewa",
    description: "Pay instantly with your eSewa wallet",
    available: false,
    icon: Wallet,
  },
  {
    id: "khalti",
    name: "Khalti",
    description: "Pay instantly with your Khalti wallet",
    available: false,
    icon: Smartphone,
  },
  {
    id: "fonepay",
    name: "Fonepay",
    description: "Scan and pay with any bank app",
    available: false,
    icon: Landmark,
  },
  {
    id: "card",
    name: "Bank Card",
    description: "Visa, Mastercard, and local debit cards",
    available: false,
    icon: CreditCard,
  },
];
