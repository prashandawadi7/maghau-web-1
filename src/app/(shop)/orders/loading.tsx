import { Container } from "@/components/ui/Container";
import { Skeleton } from "@/components/ui/Skeleton";

export default function OrdersLoading() {
  return (
    <Container className="py-8">
      <Skeleton className="h-6 w-40" />
      <div className="mt-6 flex flex-col gap-4">
        <Skeleton className="h-11 w-full rounded-full" />
        <Skeleton className="h-9 w-72 rounded-full" />
        {Array.from({ length: 3 }).map((_, i) => (
          <Skeleton key={i} className="h-40 w-full rounded-2xl" />
        ))}
      </div>
    </Container>
  );
}
