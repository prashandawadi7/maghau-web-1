import { siteConfig } from "@/config/site";
import type { Product } from "@/types/product";

/**
 * Structured data (JSON-LD) builders. Centralized here so every page
 * generates schema.org objects the same way — the alternative (each
 * page hand-rolling its own JSON-LD shape) drifts out of sync fast and
 * is easy to get subtly wrong in ways Google's validator won't forgive.
 *
 * Usage: pass the return value into the <JsonLd> component
 * (components/seo/JsonLd.tsx), never render these as raw HTML strings
 * yourself — JsonLd handles safe serialization.
 */

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}/brand/maghau-icon-512.png`,
    description: siteConfig.description,
    sameAs: Object.values(siteConfig.links).filter(Boolean),
  };
}

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "GroceryStore",
    name: siteConfig.name,
    image: `${siteConfig.url}/brand/maghau-icon-512.png`,
    url: siteConfig.url,
    description: siteConfig.description,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bharatpur",
      addressRegion: "Bagmati Province",
      addressCountry: "NP",
    },
    areaServed: {
      "@type": "City",
      name: siteConfig.launchCity,
    },
    priceRange: "Rs",
  };
}

export function productSchema(product: Product) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    brand: { "@type": "Brand", name: product.brand },
    description: product.description,
    sku: product.id,
    offers: {
      "@type": "Offer",
      priceCurrency: "NPR",
      price: product.price,
      availability: product.inStock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      url: `${siteConfig.url}/product/${product.slug}`,
    },
    aggregateRating:
      product.reviewCount > 0
        ? {
            "@type": "AggregateRating",
            ratingValue: product.rating,
            reviewCount: product.reviewCount,
          }
        : undefined,
  };
}

export interface BreadcrumbEntry {
  name: string;
  href: string;
}

export function breadcrumbSchema(items: BreadcrumbEntry[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteConfig.url}${item.href}`,
    })),
  };
}
