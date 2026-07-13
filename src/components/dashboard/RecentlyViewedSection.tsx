"use client";

import ProductRail from "@/components/product/ProductRail";
import { useRecentlyViewed } from "@/hooks/useRecentlyViewed";
import { History } from "lucide-react";

export function RecentlyViewedSection() {
  const { recentlyViewed, hasHistory } = useRecentlyViewed();

  // No empty-state card here by design — an unvisited customer's dashboard
  // simply doesn't show this rail yet, rather than displaying "nothing to
  // see" clutter above the fold on every first visit.
  if (!hasHistory) return null;

  return <ProductRail title="Recently Viewed" icon={History} products={recentlyViewed} />;
}
