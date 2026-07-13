"use client";

import { getProductBySlug, products } from "@/data/products";
import type { Product } from "@/types/product";
import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "maghau:recently-viewed";
const MAX_ITEMS = 10;

/**
 * Tracks the last-viewed product slugs in localStorage (most recent
 * first). Once user accounts are wired to a real backend, this can move
 * server-side (a `product_views` table) without changing the hook's
 * public shape — callers just get `recentlyViewed: Product[]`.
 */
export function useRecentlyViewed() {
  const [slugs, setSlugs] = useState<string[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setSlugs(JSON.parse(raw));
    } catch {
      // ignore corrupt storage
    }
  }, []);

  const recordView = useCallback((slug: string) => {
    setSlugs((prev) => {
      const next = [slug, ...prev.filter((s) => s !== slug)].slice(0, MAX_ITEMS);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const recentlyViewed: Product[] = slugs
    .map((slug) => getProductBySlug(slug))
    .filter((p): p is Product => Boolean(p));

  return { recentlyViewed, recordView, hasHistory: slugs.length > 0, allProducts: products };
}
