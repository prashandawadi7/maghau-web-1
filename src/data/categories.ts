import type { LucideIcon } from "lucide-react";
import {
  Baby,
  Carrot,
  Cookie,
  CupSoda,
  Home,
  Milk,
  Sparkles,
  ShoppingBasket,
} from "lucide-react";

export interface Category {
  icon: LucideIcon;
  name: string;
}

export const categories: Category[] = [
  { icon: ShoppingBasket, name: "Groceries" },
  { icon: Carrot, name: "Fruits & Vegetables" },
  { icon: Milk, name: "Dairy" },
  { icon: Cookie, name: "Snacks" },
  { icon: CupSoda, name: "Beverages" },
  { icon: Home, name: "Household" },
  { icon: Sparkles, name: "Personal Care" },
  { icon: Baby, name: "Baby Care" },
];
