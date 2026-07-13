import { RatingStars } from "@/components/ui/RatingStars";
import type { OrderRating } from "@/types/checkout";

export function OrderRatingSummary({ rating }: { rating: OrderRating }) {
  return (
    <div className="rounded-2xl border border-border p-5">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-ink">Your rating</h3>
        <RatingStars rating={rating.orderRating} size={16} />
      </div>
      {rating.review && (
        <p className="mt-2 text-sm text-ink-muted">&ldquo;{rating.review}&rdquo;</p>
      )}
      <p className="mt-2 text-xs text-ink-muted">
        Delivery rated {rating.deliveryRating}/5 · Thanks for the feedback!
      </p>
    </div>
  );
}
