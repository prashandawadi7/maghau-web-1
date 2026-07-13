import { Skeleton } from "@/components/ui/Skeleton";

export function ProductCardSkeleton() {
  return (
    <div className="flex w-full flex-col overflow-hidden rounded-2xl border border-border bg-white">
      <div className="p-3">
        <Skeleton className="aspect-square w-full" />
      </div>
      <div className="flex flex-col gap-2 px-4 pt-1 pb-4">
        <Skeleton className="h-3 w-16" />
        <Skeleton className="h-4 w-28" />
        <Skeleton className="h-3 w-12" />
        <div className="mt-1 flex items-center justify-between">
          <Skeleton className="h-4 w-14" />
          <Skeleton className="h-8 w-14 rounded-full" />
        </div>
      </div>
    </div>
  );
}
