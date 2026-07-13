"use client";

import { ProductImagePlaceholder } from "@/components/product/ProductImagePlaceholder";
import { popularSearches } from "@/data/search";
import { products } from "@/data/products";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { Clock, Search, TrendingUp, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const RECENT_KEY = "maghau:recent-searches";
const MAX_RECENT = 6;

interface SearchBarProps {
  variant?: "header" | "page";
  autoFocus?: boolean;
  className?: string;
}

function readRecent(): string[] {
  try {
    const raw = localStorage.getItem(RECENT_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveRecent(term: string) {
  const next = [term, ...readRecent().filter((t) => t !== term)].slice(0, MAX_RECENT);
  localStorage.setItem(RECENT_KEY, JSON.stringify(next));
  return next;
}

/**
 * Single search implementation shared by the dashboard header (compact,
 * collapses to a dropdown) and the dedicated /search page (full-width).
 * "Live search" here filters the in-memory placeholder catalog — swap
 * the filter for a Supabase full-text query later without touching the
 * UI shell.
 */
export function SearchBar({ variant = "header", autoFocus, className }: SearchBarProps) {
  const [query, setQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [recent, setRecent] = useState<string[]>([]);
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setRecent(readRecent());
  }, []);

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsFocused(false);
      }
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const trimmed = query.trim();
  const results =
    trimmed.length > 0
      ? products
          .filter(
            (p) =>
              p.name.toLowerCase().includes(trimmed.toLowerCase()) ||
              p.brand.toLowerCase().includes(trimmed.toLowerCase()),
          )
          .slice(0, 6)
      : [];

  function runSearch(term: string) {
    if (!term.trim()) return;
    setRecent(saveRecent(term.trim()));
    setIsFocused(false);
    router.push(`/search?q=${encodeURIComponent(term.trim())}`);
  }

  const showDropdown = isFocused && variant === "header";

  return (
    <div ref={containerRef} className={cn("relative w-full", className)}>
      <div
        className={cn(
          "flex items-center gap-2 rounded-full border border-border bg-brand-50/40 px-4 transition-colors",
          isFocused && "border-brand-600 bg-white ring-2 ring-brand-600/15",
          variant === "page" ? "h-12" : "h-10",
        )}
      >
        <Search size={16} className="shrink-0 text-ink-muted" />
        <input
          type="text"
          value={query}
          autoFocus={autoFocus}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onKeyDown={(e) => e.key === "Enter" && runSearch(query)}
          placeholder="Search for groceries, snacks, dairy..."
          aria-label="Search products"
          className="h-full w-full bg-transparent text-sm text-ink placeholder:text-ink-muted focus:outline-none"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear search"
            className="shrink-0 text-ink-muted hover:text-ink"
          >
            <X size={15} />
          </button>
        )}
      </div>

      <AnimatePresence>
        {showDropdown && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full right-0 left-0 z-50 mt-2 max-h-[70vh] overflow-y-auto rounded-2xl border border-border bg-white p-3 shadow-lg"
          >
            {trimmed.length === 0 ? (
              <SearchSuggestions
                recent={recent}
                onPick={runSearch}
                onClearRecent={() => {
                  localStorage.removeItem(RECENT_KEY);
                  setRecent([]);
                }}
              />
            ) : results.length > 0 ? (
              <ul className="flex flex-col gap-1">
                {results.map((product) => (
                  <li key={product.id}>
                    <Link
                      href={`/product/${product.slug}`}
                      onClick={() => setRecent(saveRecent(product.name))}
                      className="flex items-center gap-3 rounded-xl px-2 py-2 hover:bg-brand-50"
                    >
                      <ProductImagePlaceholder
                        accent={product.imageAccent}
                        className="h-10 w-10 shrink-0"
                        iconSize={16}
                      />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-ink">{product.name}</p>
                        <p className="truncate text-xs text-ink-muted">
                          {product.brand} · {product.unit}
                        </p>
                      </div>
                    </Link>
                  </li>
                ))}
                <li>
                  <button
                    type="button"
                    onClick={() => runSearch(trimmed)}
                    className="mt-1 w-full rounded-xl px-2 py-2 text-left text-sm font-medium text-brand-600 hover:bg-brand-50"
                  >
                    See all results for &ldquo;{trimmed}&rdquo;
                  </button>
                </li>
              </ul>
            ) : (
              <div className="py-6 text-center text-sm text-ink-muted">
                No products found for &ldquo;{trimmed}&rdquo;
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function SearchSuggestions({
  recent,
  onPick,
  onClearRecent,
}: {
  recent: string[];
  onPick: (term: string) => void;
  onClearRecent: () => void;
}) {
  return (
    <div className="flex flex-col gap-4">
      {recent.length > 0 && (
        <div>
          <div className="mb-2 flex items-center justify-between px-1">
            <span className="flex items-center gap-1.5 text-xs font-semibold text-ink-muted uppercase">
              <Clock size={12} /> Recent
            </span>
            <button
              type="button"
              onClick={onClearRecent}
              className="text-xs font-medium text-brand-600 hover:text-brand-700"
            >
              Clear
            </button>
          </div>
          <div className="flex flex-wrap gap-2 px-1">
            {recent.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => onPick(term)}
                className="rounded-full border border-border px-3 py-1.5 text-xs text-ink hover:border-brand-600 hover:text-brand-600"
              >
                {term}
              </button>
            ))}
          </div>
        </div>
      )}

      <div>
        <span className="mb-2 flex items-center gap-1.5 px-1 text-xs font-semibold text-ink-muted uppercase">
          <TrendingUp size={12} /> Popular searches
        </span>
        <div className="flex flex-wrap gap-2 px-1">
          {popularSearches.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => onPick(term)}
              className="rounded-full bg-brand-50 px-3 py-1.5 text-xs text-brand-700 hover:bg-brand-100"
            >
              {term}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
