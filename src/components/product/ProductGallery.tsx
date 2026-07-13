"use client";

import { ProductImagePlaceholder } from "@/components/product/ProductImagePlaceholder";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { useState } from "react";

interface ProductGalleryProps {
  accent: string;
  productName: string;
}

/**
 * Renders a large primary image with a thumbnail strip. Since we don't
 * have real product photography yet, every "thumbnail" is the same
 * placeholder — swapping in a real `images: string[]` array from the
 * product record later is a drop-in change to this component only.
 */
export function ProductGallery({ accent, productName }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const slots = 4;

  return (
    <div className="flex flex-col gap-3 sm:flex-row-reverse sm:gap-4">
      <motion.div
        key={activeIndex}
        initial={{ opacity: 0.6 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.2 }}
        className="flex-1"
      >
        <ProductImagePlaceholder
          accent={accent}
          iconSize={72}
          className="aspect-square w-full rounded-2xl"
        />
        <span className="sr-only">{productName} product image</span>
      </motion.div>

      <div className="flex gap-2 sm:flex-col">
        {Array.from({ length: slots }).map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setActiveIndex(i)}
            aria-label={`View image ${i + 1}`}
            className={cn(
              "h-16 w-16 shrink-0 overflow-hidden rounded-xl border-2 transition-colors",
              activeIndex === i ? "border-brand-600" : "border-transparent",
            )}
          >
            <ProductImagePlaceholder accent={accent} iconSize={20} className="h-full w-full rounded-none" />
          </button>
        ))}
      </div>
    </div>
  );
}
