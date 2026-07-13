"use client";

import { useGlobalSearch } from "@/context/GlobalSearchContext";
import { Search } from "lucide-react";
import { useEffect, useState } from "react";

export function SearchTrigger({ className }: { className?: string }) {
  const { open } = useGlobalSearch();
  const [isMac, setIsMac] = useState(true);

  useEffect(() => {
    setIsMac(/Mac|iPod|iPhone|iPad/.test(navigator.platform));
  }, []);

  return (
    <button
      type="button"
      onClick={open}
      className={
        className ??
        "flex h-9 w-full max-w-xs items-center gap-2 rounded-full border border-border bg-white px-3.5 text-sm text-ink-muted transition-colors hover:border-brand-600 hover:text-ink"
      }
      aria-label="Open search"
    >
      <Search size={15} />
      <span className="flex-1 text-left">Search</span>
      <kbd className="rounded border border-border px-1.5 py-0.5 text-[11px] font-medium">
        {isMac ? "⌘K" : "Ctrl K"}
      </kbd>
    </button>
  );
}
