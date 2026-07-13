import type { Category } from "@/types/product";
import {
  Baby,
  Carrot,
  Cookie,
  CupSoda,
  Home,
  Milk,
  PawPrint,
  Snowflake,
  Sparkles,
  ShoppingBasket,
} from "lucide-react";

export const dashboardCategories: Category[] = [
  { slug: "groceries", name: "Groceries", icon: ShoppingBasket, productCount: 184, accent: "#DCFCE7" },
  { slug: "fruits-vegetables", name: "Fruits & Vegetables", icon: Carrot, productCount: 96, accent: "#FEF3C7" },
  { slug: "dairy", name: "Dairy", icon: Milk, productCount: 58, accent: "#DBEAFE" },
  { slug: "beverages", name: "Beverages", icon: CupSoda, productCount: 72, accent: "#FCE7F3" },
  { slug: "snacks", name: "Snacks", icon: Cookie, productCount: 121, accent: "#FFEDD5" },
  { slug: "household", name: "Household", icon: Home, productCount: 64, accent: "#E0E7FF" },
  { slug: "personal-care", name: "Personal Care", icon: Sparkles, productCount: 89, accent: "#F3E8FF" },
  { slug: "baby-care", name: "Baby Care", icon: Baby, productCount: 41, accent: "#FEE2E2" },
  { slug: "frozen-foods", name: "Frozen Foods", icon: Snowflake, productCount: 37, accent: "#CFFAFE" },
  { slug: "pet-supplies", name: "Pet Supplies", icon: PawPrint, productCount: 29, accent: "#ECFCCB" },
];
