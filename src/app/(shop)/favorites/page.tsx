"use client";

import { ProductCard } from "@/components/product/ProductCard";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { EmptyState } from "@/components/ui/EmptyState";
import { useFavorites } from "@/context/FavoritesContext";
import { products } from "@/data/products";
import { Heart } from "lucide-react";

export default function FavoritesPage() {
  const { favoriteIds } = useFavorites();
  const favorites = products.filter((p) => favoriteIds.has(p.id));

  return (
    <Container className="py-8">
      <h1 className="text-xl font-semibold text-ink sm:text-2xl">Your Favorites</h1>

      {favorites.length === 0 ? (
        <EmptyState
          icon={Heart}
          title="No favorites yet"
          description="Tap the heart icon on any product to save it here."
          action={<Button href="/dashboard">Browse Products</Button>}
          className="py-20"
        />
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {favorites.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </Container>
  );
}
