"use client";

import { RatingStars } from "@/components/ui/RatingStars";
import { useCart } from "@/context/CartContext";
import { useFavorites } from "@/context/FavoritesContext";
import { cn } from "@/lib/utils";
import { getDiscountPercent, type Product } from "@/types/product";
import { motion } from "framer-motion";
import { Check, Heart, Minus, Plus } from "lucide-react";
import Link from "next/link";
import { ProductImagePlaceholder } from "./ProductImagePlaceholder";

interface ProductCardProps {
  product: Product;
  className?: string;
}

/**
 * The single product card used everywhere in the catalog (rails, grids,
 * search results, similar products). Keeping one implementation means a
 * pricing or layout tweak applies consistently across the whole app.
 */
export function ProductCard({ product, className }: ProductCardProps) {
  const { addItem, updateQuantity, getQuantity } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();

  const discount = getDiscountPercent(product);
  const favorite = isFavorite(product.id);
  const quantity = getQuantity(product.id);

  return (
    <div
      className={cn(
        "group relative flex w-full flex-col overflow-hidden rounded-2xl border border-border bg-white transition-shadow hover:shadow-md",
        className,
      )}
    >
      <Link href={`/product/${product.slug}`} className="block">
        <div className="relative p-3">
          <ProductImagePlaceholder accent={product.imageAccent} className="aspect-square w-full" />

          {discount && (
            <span className="absolute top-5 left-5 rounded-full bg-brand-600 px-2 py-0.5 text-xs font-semibold text-white">
              -{discount}%
            </span>
          )}

          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              toggleFavorite(product.id);
            }}
            aria-label={favorite ? "Remove from favorites" : "Add to favorites"}
            aria-pressed={favorite}
            className="absolute top-5 right-5 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 shadow-sm backdrop-blur-sm transition-transform active:scale-90"
          >
            <Heart
              size={16}
              className={cn(
                "transition-colors",
                favorite ? "fill-red-500 text-red-500" : "text-ink-muted",
              )}
            />
          </button>

          {!product.inStock && (
            <div className="absolute inset-3 flex items-center justify-center rounded-xl bg-white/70 backdrop-blur-[1px]">
              <span className="rounded-full bg-ink px-3 py-1 text-xs font-medium text-white">
                Out of stock
              </span>
            </div>
          )}
        </div>

        <div className="px-4 pt-1">
          <p className="truncate text-xs text-ink-muted">{product.brand}</p>
          <h3 className="mt-0.5 truncate text-sm font-medium text-ink">{product.name}</h3>
          <p className="mt-0.5 text-xs text-ink-muted">{product.unit}</p>
          <RatingStars rating={product.rating} reviewCount={product.reviewCount} className="mt-1.5" />
        </div>
      </Link>

      <div className="flex items-center justify-between px-4 pt-2 pb-4">
        <div className="flex items-baseline gap-1.5">
          <span className="text-sm font-semibold text-ink">Rs {product.price}</span>
          {product.originalPrice && (
            <span className="text-xs text-ink-muted line-through">
              Rs {product.originalPrice}
            </span>
          )}
        </div>

        {quantity === 0 ? (
          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            disabled={!product.inStock}
            onClick={() => addItem(product)}
            className="flex h-8 items-center justify-center rounded-full bg-brand-50 px-3 text-xs font-semibold text-brand-700 transition-colors hover:bg-brand-100 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Add
          </motion.button>
        ) : (
          <div className="flex h-8 items-center gap-2.5 rounded-full bg-brand-600 px-2.5 text-white">
            <button
              type="button"
              aria-label="Decrease quantity"
              onClick={() => updateQuantity(product.id, quantity - 1)}
              className="flex h-5 w-5 items-center justify-center"
            >
              <Minus size={13} />
            </button>
            <span className="w-3 text-center text-xs font-semibold">{quantity}</span>
            <button
              type="button"
              aria-label="Increase quantity"
              onClick={() => updateQuantity(product.id, quantity + 1)}
              className="flex h-5 w-5 items-center justify-center"
            >
              <Plus size={13} />
            </button>
          </div>
        )}
      </div>

      {quantity > 0 && (
        <div className="absolute top-5 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full bg-ink px-2 py-0.5 text-[10px] font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">
          <Check size={10} /> In cart
        </div>
      )}
    </div>
  );
}
