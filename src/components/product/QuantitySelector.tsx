"use client";

import { Minus, Plus } from "lucide-react";

interface QuantitySelectorProps {
  quantity: number;
  onChange: (quantity: number) => void;
  max?: number;
}

export function QuantitySelector({ quantity, onChange, max = 20 }: QuantitySelectorProps) {
  return (
    <div className="flex h-11 items-center gap-4 rounded-full border border-border px-2">
      <button
        type="button"
        aria-label="Decrease quantity"
        onClick={() => onChange(Math.max(1, quantity - 1))}
        className="flex h-7 w-7 items-center justify-center rounded-full text-ink-muted hover:bg-brand-50 hover:text-brand-600"
      >
        <Minus size={15} />
      </button>
      <span className="w-4 text-center text-sm font-semibold text-ink" aria-live="polite">
        {quantity}
      </span>
      <button
        type="button"
        aria-label="Increase quantity"
        onClick={() => onChange(Math.min(max, quantity + 1))}
        className="flex h-7 w-7 items-center justify-center rounded-full text-ink-muted hover:bg-brand-50 hover:text-brand-600"
      >
        <Plus size={15} />
      </button>
    </div>
  );
}
