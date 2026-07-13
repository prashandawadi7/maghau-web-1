import { cn } from "@/lib/utils";
import { PackageOpen } from "lucide-react";

interface ProductImagePlaceholderProps {
  accent: string;
  className?: string;
  iconSize?: number;
}

/**
 * Standard placeholder for product photography we don't have yet. Every
 * product card and detail page renders this the same way (accent-tinted
 * background + centered icon) so the catalog looks cohesive even without
 * real images — and swapping in real photos later is a one-line change
 * in ProductCard/ProductGallery, not a redesign.
 */
export function ProductImagePlaceholder({
  accent,
  className,
  iconSize = 32,
}: ProductImagePlaceholderProps) {
  return (
    <div
      className={cn("flex items-center justify-center rounded-xl", className)}
      style={{ backgroundColor: accent }}
    >
      <PackageOpen size={iconSize} className="text-ink/30" strokeWidth={1.5} />
    </div>
  );
}
