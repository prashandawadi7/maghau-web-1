"use client";

import { Button } from "@/components/ui/Button";
import { QuantitySelector } from "@/components/product/QuantitySelector";
import { useCart } from "@/context/CartContext";
import type { Product } from "@/types/product";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ShoppingCart, Zap } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function ProductPurchaseActions({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);
  const { addItem } = useCart();
  const router = useRouter();

  function handleAddToCart() {
    addItem(product, quantity);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1800);
  }

  function handleBuyNow() {
    addItem(product, quantity);
    router.push("/cart");
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <span className="text-sm font-medium text-ink">Quantity</span>
        <QuantitySelector quantity={quantity} onChange={setQuantity} />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <Button
          onClick={handleAddToCart}
          disabled={!product.inStock}
          variant="secondary"
          size="lg"
          className="flex-1"
          icon={
            <AnimatePresence mode="wait" initial={false}>
              {justAdded ? (
                <motion.span
                  key="check"
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.6, opacity: 0 }}
                >
                  <Check size={18} className="text-brand-600" />
                </motion.span>
              ) : (
                <motion.span
                  key="cart"
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.6, opacity: 0 }}
                >
                  <ShoppingCart size={18} />
                </motion.span>
              )}
            </AnimatePresence>
          }
        >
          {justAdded ? "Added to Cart" : "Add to Cart"}
        </Button>

        <Button
          onClick={handleBuyNow}
          disabled={!product.inStock}
          size="lg"
          className="flex-1"
          icon={<Zap size={18} />}
        >
          Buy Now
        </Button>
      </div>

      {!product.inStock && (
        <p className="text-sm text-red-600">This item is currently out of stock.</p>
      )}
    </div>
  );
}
