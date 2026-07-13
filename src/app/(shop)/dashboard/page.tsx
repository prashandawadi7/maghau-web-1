import { BannerSlider } from "@/components/dashboard/BannerSlider";
import { CategoryGrid } from "@/components/dashboard/CategoryGrid";
import { RecentlyViewedSection } from "@/components/dashboard/RecentlyViewedSection";
import { WelcomeSection } from "@/components/dashboard/WelcomeSection";
import ProductRail from "@/components/product/ProductRail";
import { getProductsByTag } from "@/data/products";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Your Dashboard",
  description: "Groceries and daily essentials, delivered in minutes.",
};

export default function DashboardPage() {
  const featured = getProductsByTag("featured");
  const popular = getProductsByTag("popular");
  const newArrivals = getProductsByTag("new");
  const bestSellers = getProductsByTag("bestseller");
  const recommended = getProductsByTag("recommended");

  return (
    <main>
      <WelcomeSection />

      <BannerSlider />

      <CategoryGrid />

      <ProductRail
        title="Featured Products"
        products={featured}
        viewAllHref="/search?tag=featured"
      />

      <ProductRail
        title="Popular Right Now"
        products={popular}
        viewAllHref="/search?tag=popular"
      />

      <ProductRail
        title="New Arrivals"
        products={newArrivals}
        viewAllHref="/search?tag=new"
      />

      <ProductRail
        title="Best Sellers"
        products={bestSellers}
        viewAllHref="/search?tag=bestseller"
      />

      <ProductRail
        title="Recommended for You"
        products={recommended}
        viewAllHref="/search?tag=recommended"
      />

      <RecentlyViewedSection />
    </main>
  );
}