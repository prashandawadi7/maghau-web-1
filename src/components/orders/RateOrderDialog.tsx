"use client";

import { Button } from "@/components/ui/Button";
import type { CartLine } from "@/context/CartContext";
import { useDialogA11y } from "@/hooks/useDialogA11y";
import type { OrderRating } from "@/types/checkout";
import { AnimatePresence, motion } from "framer-motion";
import { Star, ThumbsDown, ThumbsUp, X } from "lucide-react";
import { useState } from "react";

interface RateOrderDialogProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartLine[];
  onSubmit: (rating: OrderRating) => void;
}

function StarPicker({ value, onChange, label }: { value: number; onChange: (v: number) => void; label: string }) {
  return (
    <div>
      <p className="text-sm font-medium text-ink">{label}</p>
      <div className="mt-2 flex gap-1.5" role="radiogroup" aria-label={label}>
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            role="radio"
            aria-checked={value === star}
            aria-label={`${star} star${star > 1 ? "s" : ""}`}
            onClick={() => onChange(star)}
            className="transition-transform active:scale-90"
          >
            <Star
              size={28}
              className={star <= value ? "fill-amber-400 text-amber-400" : "fill-border text-border"}
            />
          </button>
        ))}
      </div>
    </div>
  );
}

export function RateOrderDialog({ isOpen, onClose, items, onSubmit }: RateOrderDialogProps) {
  const [orderRating, setOrderRating] = useState(0);
  const [deliveryRating, setDeliveryRating] = useState(0);
  const [review, setReview] = useState("");
  const [feedback, setFeedback] = useState<Record<string, boolean>>({});
  const dialogRef = useDialogA11y(isOpen, onClose);

  function handleSubmit() {
    if (orderRating === 0) return;
    onSubmit({
      orderRating,
      deliveryRating: deliveryRating || orderRating,
      review: review.trim() || undefined,
      productFeedback: Object.entries(feedback).map(([productId, liked]) => ({
        productId,
        liked,
      })),
      ratedAt: new Date().toISOString(),
    });
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-ink/40 backdrop-blur-[1px]"
            aria-hidden
          />
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="rate-order-title"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-4 bottom-4 z-50 mx-auto max-h-[85vh] max-w-md overflow-y-auto rounded-2xl border border-border bg-white p-6 sm:inset-x-auto sm:top-1/2 sm:right-auto sm:left-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2"
          >
            <div className="flex items-start justify-between">
              <h2 id="rate-order-title" className="text-base font-semibold text-ink">
                Rate your order
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="text-ink-muted hover:text-ink"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mt-5 flex flex-col gap-6">
              <StarPicker value={orderRating} onChange={setOrderRating} label="How was your order overall?" />
              <StarPicker value={deliveryRating} onChange={setDeliveryRating} label="How was the delivery experience?" />

              <div>
                <label htmlFor="review" className="text-sm font-medium text-ink">
                  Write a review (optional)
                </label>
                <textarea
                  id="review"
                  value={review}
                  onChange={(e) => setReview(e.target.value)}
                  rows={3}
                  placeholder="Tell us more about your experience..."
                  className="mt-2 w-full resize-none rounded-xl border border-border p-3 text-sm text-ink placeholder:text-ink-muted focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600/20"
                />
              </div>

              <div>
                <p className="text-sm font-medium text-ink">How were the products?</p>
                <div className="mt-2 flex flex-col gap-2">
                  {items.map(({ product }) => (
                    <div
                      key={product.id}
                      className="flex items-center justify-between rounded-xl border border-border px-3.5 py-2.5"
                    >
                      <span className="truncate text-sm text-ink">{product.name}</span>
                      <div className="flex shrink-0 gap-1.5">
                        <button
                          type="button"
                          aria-label={`Liked ${product.name}`}
                          onClick={() => setFeedback((f) => ({ ...f, [product.id]: true }))}
                          className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors ${
                            feedback[product.id] === true
                              ? "bg-brand-600 text-white"
                              : "bg-brand-50 text-brand-600 hover:bg-brand-100"
                          }`}
                        >
                          <ThumbsUp size={14} />
                        </button>
                        <button
                          type="button"
                          aria-label={`Disliked ${product.name}`}
                          onClick={() => setFeedback((f) => ({ ...f, [product.id]: false }))}
                          className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors ${
                            feedback[product.id] === false
                              ? "bg-red-500 text-white"
                              : "bg-red-50 text-red-500 hover:bg-red-100"
                          }`}
                        >
                          <ThumbsDown size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <Button
              onClick={handleSubmit}
              disabled={orderRating === 0}
              className="mt-6 w-full"
              size="lg"
            >
              Submit Rating
            </Button>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
