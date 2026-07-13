import { cn } from "@/lib/utils";
import { Star } from "lucide-react";

interface RatingStarsProps {
  rating: number; // 0–5
  reviewCount?: number;
  size?: number;
  className?: string;
}

/**
 * Renders a 5-star rating (filled proportional to `rating`) with an
 * optional review count. Purely presentational — `rating` is expected
 * pre-computed from wherever the review data eventually lives.
 */
export function RatingStars({ rating, reviewCount, size = 14, className }: RatingStarsProps) {
  return (
    <div className={cn("flex items-center gap-1", className)}>
      <div className="flex items-center gap-0.5" role="img" aria-label={`Rated ${rating} out of 5`}>
        {Array.from({ length: 5 }).map((_, i) => {
          const filled = i + 1 <= Math.round(rating);
          return (
            <Star
              key={i}
              size={size}
              className={filled ? "fill-amber-400 text-amber-400" : "fill-border text-border"}
            />
          );
        })}
      </div>
      {reviewCount !== undefined && (
        <span className="text-xs text-ink-muted">({reviewCount})</span>
      )}
    </div>
  );
}
