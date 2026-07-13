"use client";

import { ProductImagePlaceholder } from "@/components/product/ProductImagePlaceholder";
import { QuantitySelector } from "@/components/product/QuantitySelector";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { EmptyState } from "@/components/ui/EmptyState";
import { useCart } from "@/context/CartContext";
import { ShoppingCart, Trash2 } from "lucide-react";
import Link from "next/link";

export default function CartPage() {
  const { lines, subtotal, updateQuantity, removeItem } = useCart();

  if (lines.length === 0) {
    return (
      <Container className="py-10">
        <EmptyState
          icon={ShoppingCart}
          title="Your cart is empty"
          description="Add items from the dashboard to see them here."
          action={<Button href="/dashboard">Start Shopping</Button>}
          className="py-20"
        />
      </Container>
    );
  }

  const deliveryFee = subtotal >= 500 ? 0 : 49;

  return (
    <Container className="py-8">
      <h1 className="text-xl font-semibold text-ink sm:text-2xl">Your Cart</h1>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-3">
        <ul className="flex flex-col gap-4 lg:col-span-2">
          {lines.map(({ product, quantity }) => (
            <li
              key={product.id}
              className="flex items-center gap-4 rounded-2xl border border-border p-4"
            >
              <Link href={`/product/${product.slug}`} className="shrink-0">
                <ProductImagePlaceholder
                  accent={product.imageAccent}
                  className="h-16 w-16"
                  iconSize={22}
                />
              </Link>
              <div className="min-w-0 flex-1">
                <Link href={`/product/${product.slug}`}>
                  <p className="truncate text-sm font-medium text-ink">{product.name}</p>
                </Link>
                <p className="text-xs text-ink-muted">
                  {product.brand} · {product.unit}
                </p>
                <p className="mt-1 text-sm font-semibold text-ink">Rs {product.price}</p>
              </div>
              <QuantitySelector
                quantity={quantity}
                onChange={(q) => updateQuantity(product.id, q)}
              />
              <button
                type="button"
                onClick={() => removeItem(product.id)}
                aria-label={`Remove ${product.name} from cart`}
                className="text-ink-muted hover:text-red-500"
              >
                <Trash2 size={17} />
              </button>
            </li>
          ))}
        </ul>

        <div className="h-fit rounded-2xl border border-border p-5">
          <h2 className="text-sm font-semibold text-ink">Order Summary</h2>
          <div className="mt-4 flex flex-col gap-2 text-sm">
            <div className="flex justify-between text-ink-muted">
              <span>Subtotal</span>
              <span>Rs {subtotal}</span>
            </div>
            <div className="flex justify-between text-ink-muted">
              <span>Delivery fee</span>
              <span>{deliveryFee === 0 ? "Free" : `Rs ${deliveryFee}`}</span>
            </div>
            <div className="mt-2 flex justify-between border-t border-border pt-2 text-base font-semibold text-ink">
              <span>Total</span>
              <span>Rs {subtotal + deliveryFee}</span>
            </div>
          </div>
          <Button className="mt-5 w-full" size="lg" disabled>
            Checkout (coming soon)
          </Button>
        </div>
      </div>
    </Container>
  );
}
