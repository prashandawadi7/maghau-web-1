import { RatingStars } from "@/components/ui/RatingStars";
import { EmptyState } from "@/components/ui/EmptyState";
import { MessageSquare } from "lucide-react";
import type { Product } from "@/types/product";

interface ReviewsSectionProps {
  product: Product;
}

/**
 * Placeholder for customer reviews — no `reviews` table exists yet, so
 * this shows the aggregate rating (already on the product record) plus
 * an empty state instead of fake review text, which would be misleading
 * once real reviews start coming in.
 */
export function ReviewsSection({ product }: ReviewsSectionProps) {
  return (
    <div className="border-t border-border pt-8">
      <div className="flex items-center gap-4">
        <h2 className="text-lg font-semibold text-ink">Customer Reviews</h2>
        <RatingStars rating={product.rating} reviewCount={product.reviewCount} size={16} />
      </div>

      <EmptyState
        icon={MessageSquare}
        title="Reviews are coming soon"
        description="We're building out full customer reviews for every product. Check back shortly."
        className="py-10"
      />
    </div>
  );
}
