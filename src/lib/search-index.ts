import { dashboardCategories } from "@/data/dashboard-categories";
import { faqItems } from "@/data/faq";
import { blogPostStubs } from "@/data/blog";
import { products } from "@/data/products";
import { sitePages } from "@/data/site-pages";
import type { LucideIcon } from "lucide-react";
import { FileText, HelpCircle, LayoutGrid, Newspaper, Package } from "lucide-react";

export type SearchResultType = "product" | "category" | "faq" | "blog" | "page";

export interface SearchResult {
  id: string;
  type: SearchResultType;
  title: string;
  description: string;
  href: string | null; // null = not navigable yet (e.g. blog placeholders)
  icon: LucideIcon;
}

export const SEARCH_TYPE_LABELS: Record<SearchResultType, string> = {
  product: "Products",
  category: "Categories",
  faq: "FAQ",
  blog: "Blog",
  page: "Pages",
};

/** Builds the full searchable index once per module load — all sources are static/in-memory today, so this is cheap. Swap individual sources for API calls later without changing the shape consumers rely on. */
function buildIndex(): SearchResult[] {
  const productResults: SearchResult[] = products.map((p) => ({
    id: `product-${p.id}`,
    type: "product",
    title: p.name,
    description: `${p.brand} · ${p.unit}`,
    href: `/product/${p.slug}`,
    icon: Package,
  }));

  const categoryResults: SearchResult[] = dashboardCategories.map((c) => ({
    id: `category-${c.slug}`,
    type: "category",
    title: c.name,
    description: `${c.productCount} items`,
    href: `/search?category=${c.slug}`,
    icon: LayoutGrid,
  }));

  const faqResults: SearchResult[] = faqItems.map((f, i) => ({
    id: `faq-${i}`,
    type: "faq",
    title: f.question,
    description: f.answer,
    href: "/#faq",
    icon: HelpCircle,
  }));

  const blogResults: SearchResult[] = blogPostStubs.map((b) => ({
    id: `blog-${b.id}`,
    type: "blog",
    title: b.title,
    description: b.excerpt,
    href: null,
    icon: Newspaper,
  }));

  const pageResults: SearchResult[] = sitePages.map((p) => ({
    id: `page-${p.href}`,
    type: "page",
    title: p.title,
    description: p.description,
    href: p.href,
    icon: FileText,
  }));

  return [...productResults, ...categoryResults, ...faqResults, ...blogResults, ...pageResults];
}

const searchIndex = buildIndex();

export interface SearchOptions {
  limit?: number;
  types?: SearchResultType[];
}

export function search(query: string, options: SearchOptions = {}): SearchResult[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  const pool = options.types
    ? searchIndex.filter((r) => options.types!.includes(r.type))
    : searchIndex;

  const matches = pool.filter(
    (r) => r.title.toLowerCase().includes(q) || r.description.toLowerCase().includes(q),
  );

  // Titles that start with the query rank above titles that merely contain it.
  matches.sort((a, b) => {
    const aStarts = a.title.toLowerCase().startsWith(q) ? 0 : 1;
    const bStarts = b.title.toLowerCase().startsWith(q) ? 0 : 1;
    return aStarts - bStarts;
  });

  return options.limit ? matches.slice(0, options.limit) : matches;
}
