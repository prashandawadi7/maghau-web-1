import { SearchBar } from "@/components/dashboard/SearchBar";
import { SearchResults } from "@/components/dashboard/SearchResults";
import { Container } from "@/components/ui/Container";
import { ProductCardSkeleton } from "@/components/product/ProductCardSkeleton";
import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Search",
  description: "Search groceries and daily essentials on MAGHAU.",
};

export default function SearchPage() {
  return (
    <main>
      <Container className="py-6">
        <div className="mx-auto max-w-2xl lg:hidden">
          <SearchBar variant="page" autoFocus />
        </div>

        <div className="mt-6">
          <Suspense fallback={<SearchResultsSkeleton />}>
            <SearchResults />
          </Suspense>
        </div>
      </Container>
    </main>
  );
}

function SearchResultsSkeleton() {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
      {Array.from({ length: 10 }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
}
