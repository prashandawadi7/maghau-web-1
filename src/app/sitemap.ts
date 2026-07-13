import { siteConfig } from "@/config/site";
import { dashboardCategories } from "@/data/dashboard-categories";
import { products } from "@/data/products";
import type { MetadataRoute } from "next";

/**
 * Generated at build time (and revalidated per `revalidate` below) rather
 * than hand-maintained — every product/category added to the placeholder
 * catalog automatically gets a sitemap entry with no extra step. Once
 * products live in Supabase, swap the `products`/`dashboardCategories`
 * imports for a database query; the shape returned here doesn't change.
 */
export const revalidate = 3600; // 1 hour — matches product data's assumed change frequency

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    { url: siteConfig.url, changeFrequency: "daily", priority: 1 },
    { url: `${siteConfig.url}/dashboard`, changeFrequency: "hourly", priority: 0.9 },
    { url: `${siteConfig.url}/search`, changeFrequency: "daily", priority: 0.6 },
    { url: `${siteConfig.url}/partner`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${siteConfig.url}/rider`, changeFrequency: "monthly", priority: 0.5 },
  ];

  const productPages: MetadataRoute.Sitemap = products.map((product) => ({
    url: `${siteConfig.url}/product/${product.slug}`,
    changeFrequency: "daily",
    priority: 0.7,
  }));

  const categoryPages: MetadataRoute.Sitemap = dashboardCategories.map((category) => ({
    url: `${siteConfig.url}/search?category=${category.slug}`,
    changeFrequency: "daily",
    priority: 0.6,
  }));

  return [...staticPages, ...productPages, ...categoryPages];
}
