"use client";

import { useGlobalSearch } from "@/context/GlobalSearchContext";
import { useRecentSearches } from "@/hooks/useRecentSearches";
import { popularSearches } from "@/data/search";
import { search, SEARCH_TYPE_LABELS, type SearchResult } from "@/lib/search-index";
import { AnimatePresence, motion } from "framer-motion";
import { Clock, CornerDownLeft, Search, SearchX, TrendingUp } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";

const RECENT_KEY = "maghau:global-search-recent";

export function GlobalSearch() {
  const { isOpen, close } = useGlobalSearch();
  const { recent, addRecent, clearRecent } = useRecentSearches(RECENT_KEY);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const results = useMemo(() => search(query, { limit: 24 }), [query]);

  useEffect(() => {
    if (isOpen) {
      setQuery("");
      setActiveIndex(0);
      const id = setTimeout(() => inputRef.current?.focus(), 50);
      return () => clearTimeout(id);
    }
  }, [isOpen]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  function navigateTo(result: SearchResult) {
    if (!result.href) return;
    addRecent(result.title);
    close();
    router.push(result.href);
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (results.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => (i + 1) % results.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => (i - 1 + results.length) % results.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      const target = results[activeIndex];
      if (target) navigateTo(target);
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="fixed inset-0 z-[100] bg-ink/50 backdrop-blur-sm"
            aria-hidden
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Search MAGHAU"
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.4, 0, 0.2, 1] }}
            className="fixed inset-x-4 top-[8vh] z-[101] mx-auto max-w-xl overflow-hidden rounded-2xl border border-border bg-white shadow-2xl sm:inset-x-auto sm:left-1/2 sm:w-full sm:-translate-x-1/2"
          >
            <div className="flex items-center gap-3 border-b border-border px-4">
              <Search size={18} className="shrink-0 text-ink-muted" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Search products, categories, help, and more..."
                aria-label="Search"
                aria-activedescendant={
                  results[activeIndex] ? `result-${results[activeIndex].id}` : undefined
                }
                role="combobox"
                aria-expanded={results.length > 0}
                aria-controls="global-search-results"
                autoComplete="off"
                className="h-14 w-full bg-transparent text-sm text-ink placeholder:text-ink-muted focus:outline-none"
              />
              <button
                type="button"
                onClick={close}
                aria-label="Close search"
                className="shrink-0 rounded-md border border-border px-1.5 py-0.5 text-[11px] font-medium text-ink-muted"
              >
                Esc
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-2" id="global-search-results">
              {query.trim().length === 0 ? (
                <SearchLanding recent={recent} onPick={setQuery} onClearRecent={clearRecent} />
              ) : results.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-14 text-center">
                  <SearchX size={26} className="text-ink-muted" />
                  <p className="mt-3 text-sm font-medium text-ink">
                    No results for &ldquo;{query}&rdquo;
                  </p>
                  <p className="mt-1 text-xs text-ink-muted">
                    Try a different term, or browse categories from the dashboard.
                  </p>
                </div>
              ) : (
                <ResultsList
                  results={results}
                  activeIndex={activeIndex}
                  onHover={setActiveIndex}
                  onSelect={navigateTo}
                />
              )}
            </div>

            <div className="hidden items-center gap-4 border-t border-border px-4 py-2.5 text-xs text-ink-muted sm:flex">
              <span className="flex items-center gap-1.5">
                <ArrowKeyIcon /> Navigate
              </span>
              <span className="flex items-center gap-1.5">
                <CornerDownLeft size={12} /> Select
              </span>
              <span className="ml-auto">Esc to close</span>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function ArrowKeyIcon() {
  return (
    <span className="flex gap-0.5">
      <kbd className="rounded border border-border px-1">↑</kbd>
      <kbd className="rounded border border-border px-1">↓</kbd>
    </span>
  );
}

function SearchLanding({
  recent,
  onPick,
  onClearRecent,
}: {
  recent: string[];
  onPick: (term: string) => void;
  onClearRecent: () => void;
}) {
  return (
    <div className="flex flex-col gap-4 px-2 py-3">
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

function ResultsList({
  results,
  activeIndex,
  onHover,
  onSelect,
}: {
  results: SearchResult[];
  activeIndex: number;
  onHover: (index: number) => void;
  onSelect: (result: SearchResult) => void;
}) {
  const grouped = new Map<string, SearchResult[]>();
  results.forEach((r) => {
    const list = grouped.get(r.type) ?? [];
    list.push(r);
    grouped.set(r.type, list);
  });

  let runningIndex = -1;

  return (
    <div className="flex flex-col gap-4">
      {Array.from(grouped.entries()).map(([type, items]) => (
        <div key={type}>
          <p className="mb-1 px-2 text-xs font-semibold text-ink-muted uppercase">
            {SEARCH_TYPE_LABELS[type as keyof typeof SEARCH_TYPE_LABELS]}
          </p>
          <ul>
            {items.map((result) => {
              runningIndex += 1;
              const isActive = runningIndex === activeIndex;
              const Icon = result.icon;
              const isNavigable = result.href !== null;

              return (
                <li key={result.id} id={`result-${result.id}`} role="option" aria-selected={isActive}>
                  <button
                    type="button"
                    disabled={!isNavigable}
                    onMouseEnter={() => onHover(runningIndex)}
                    onClick={() => onSelect(result)}
                    className={`flex w-full items-center gap-3 rounded-xl px-2.5 py-2.5 text-left transition-colors ${
                      isActive ? "bg-brand-50" : "hover:bg-brand-50/60"
                    } ${!isNavigable ? "cursor-default opacity-60" : ""}`}
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-ink-muted ring-1 ring-border">
                      <Icon size={16} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-ink">{result.title}</p>
                      <p className="truncate text-xs text-ink-muted">{result.description}</p>
                    </div>
                    {!isNavigable && (
                      <span className="shrink-0 rounded-full bg-border px-2 py-0.5 text-[10px] font-medium text-ink-muted">
                        Coming soon
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}
