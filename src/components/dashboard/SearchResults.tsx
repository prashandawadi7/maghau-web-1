"use client";

import { ProductCard } from "@/components/product/ProductCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { dashboardCategories } from "@/data/dashboard-categories";
import { products } from "@/data/products";
import type { ProductTag } from "@/types/product";
import { SearchX } from "lucide-react";
import { useSearchParams } from "next/navigation";

const TAG_LABELS: Record<ProductTag, string> = {
  featured: "Featured Products",
  popular: "Popular Right Now",
  new: "New Arrivals",
  bestseller: "Best Sellers",
  recommended: "Recommended for You",
};

export function SearchResults() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q")?.trim() ?? "";
  const category = searchParams.get("category");
  const tag = searchParams.get("tag") as ProductTag | null;

  let results = products;
  let heading = "All Products";

  if (query) {
    const q = query.toLowerCase();
    results = results.filter(
      (p) => p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q),
    );
    heading = `Results for "${query}"`;
  } else if (category) {
    results = results.filter((p) => p.categorySlug === category);
    heading = dashboardCategories.find((c) => c.slug === category)?.name ?? "Category";
  } else if (tag) {
    results = results.filter((p) => p.tags.includes(tag));
    heading = TAG_LABELS[tag] ?? "Products";
  }

  return (
    <div>
      <h1 className="mb-4 text-lg font-semibold text-ink sm:text-xl">
        {heading}
        <span className="ml-2 text-sm font-normal text-ink-muted">
          {results.length} {results.length === 1 ? "item" : "items"}
        </span>
      </h1>

      {results.length === 0 ? (
        <EmptyState
          icon={SearchX}
          title="No products found"
          description="Try a different search term or browse our categories instead."
        />
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {results.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
