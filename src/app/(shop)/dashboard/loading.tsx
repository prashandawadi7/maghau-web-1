import { ProductCardSkeleton } from "@/components/product/ProductCardSkeleton";
import { Container } from "@/components/ui/Container";
import { Skeleton } from "@/components/ui/Skeleton";

export default function DashboardLoading() {
  return (
    <main>
      <Container className="pt-6">
        <Skeleton className="h-6 w-64" />
        <Skeleton className="mt-2 h-4 w-80" />
      </Container>

      <Container className="pt-6">
        <Skeleton className="h-40 w-full rounded-2xl sm:h-52" />
      </Container>

      <Container className="pt-8">
        <Skeleton className="mb-4 h-5 w-40" />
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-5">
          {Array.from({ length: 10 }).map((_, i) => (
            <Skeleton key={i} className="h-28 w-full" />
          ))}
        </div>
      </Container>

      <Container className="pt-8">
        <Skeleton className="mb-4 h-5 w-48" />
        <div className="flex gap-4 overflow-hidden">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="w-[168px] shrink-0 sm:w-[200px]">
              <ProductCardSkeleton />
            </div>
          ))}
        </div>
      </Container>
    </main>
  );
}
