import { ProductCardSkeleton } from "@/components/product/ProductCardSkeleton";
import { Container } from "@/components/ui/Container";
import { Skeleton } from "@/components/ui/Skeleton";

export default function FavoritesLoading() {
  return (
    <Container className="py-8">
      <Skeleton className="h-6 w-40" />
      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {Array.from({ length: 10 }).map((_, i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </div>
    </Container>
  );
}
