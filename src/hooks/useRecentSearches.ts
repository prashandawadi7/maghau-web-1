"use client";

import { useCallback, useEffect, useState } from "react";

const MAX_RECENT = 8;

/**
 * Shared recent-search persistence, parameterized by storage key so the
 * dashboard's product-only SearchBar and the sitewide GlobalSearch can
 * each keep their own history without stepping on each other.
 */
export function useRecentSearches(storageKey: string) {
  const [recent, setRecent] = useState<string[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) setRecent(JSON.parse(raw));
    } catch {
      // ignore corrupt storage
    }
  }, [storageKey]);

  const addRecent = useCallback(
    (term: string) => {
      const trimmed = term.trim();
      if (!trimmed) return;
      setRecent((prev) => {
        const next = [trimmed, ...prev.filter((t) => t !== trimmed)].slice(0, MAX_RECENT);
        try {
          localStorage.setItem(storageKey, JSON.stringify(next));
        } catch {
          // storage unavailable — history just won't persist this session
        }
        return next;
      });
    },
    [storageKey],
  );

  const clearRecent = useCallback(() => {
    setRecent([]);
    try {
      localStorage.removeItem(storageKey);
    } catch {
      // ignore
    }
  }, [storageKey]);

  return { recent, addRecent, clearRecent };
}
