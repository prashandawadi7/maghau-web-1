import type { LucideIcon } from "lucide-react";

/**
 * Domain types for the product catalog. Kept separate from types/index.ts
 * (which is for genuinely global/cross-cutting shapes) since these will
 * grow quickly once the real database schema lands — easier to evolve
 * in their own file.
 */

export type ProductTag =
  | "featured"
  | "popular"
  | "new"
  | "bestseller"
  | "recommended";

export interface NutritionFact {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  unit: string; // e.g. "1 kg", "500 ml", "6 pieces"
  categorySlug: string;
  price: number; // current price, in NPR
  originalPrice?: number; // present when the item is discounted
  rating: number; // 0–5
  reviewCount: number;
  tags: ProductTag[];
  inStock: boolean;
  description: string;
  ingredients?: string;
  nutrition?: NutritionFact[];
  /** Deterministic accent color for the placeholder product image (hex). */
  imageAccent: string;
}

export interface Category {
  slug: string;
  name: string;
  icon: LucideIcon;
  productCount: number;
  accent: string;
}

/** Computed discount percentage — derived, never stored, to avoid drift. */
export function getDiscountPercent(product: Product): number | null {
  if (!product.originalPrice || product.originalPrice <= product.price) return null;
  return Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100,
  );
}
