import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import type { Product } from "@/types/product";

interface ProductRailProps {
  title: string;
  products: Product[];
  viewAllHref?: string;
  icon?: LucideIcon;
}

export default function ProductRail({
  title,
  products,
  viewAllHref,
  icon: Icon,
}: ProductRailProps) {
  return (
    <section className="my-8">
      <div className="flex items-center justify-between mb-4 px-4">
        <div className="flex items-center gap-2">
          {Icon && <Icon size={20} />}

          <h2 className="text-xl font-bold">
            {title}
          </h2>
        </div>

        {viewAllHref && (
          <Link
            href={viewAllHref}
            className="text-green-600 text-sm font-medium"
          >
            View All
          </Link>
        )}
      </div>

      <div className="flex gap-4 overflow-x-auto px-4 scrollbar-hide">
        {products.map((product) => (
          <div
            key={product.id}
            className="min-w-[180px] rounded-xl border p-3 bg-white"
          >
            <div className="w-full h-36 rounded-lg bg-gray-100 flex items-center justify-center">
              Product Image
            </div>

            <h3 className="font-semibold mt-2">
              {product.name}
            </h3>

            <p className="text-green-600 font-bold">
              Rs. {product.price}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}