"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown, MapPin } from "lucide-react";
import { useState } from "react";

const areas = [
  "Bharatpur-10, Narayangarh",
  "Bharatpur-5, Pulchowk",
  "Bharatpur-11, Ratnanagar Rd",
  "Bharatpur-4, Bagmati",
  "Bharatpur-2, Jutpani",
];

/**
 * Lets the customer pick their delivery area. Local state only for now —
 * once accounts have saved addresses, this becomes a dropdown backed by
 * the user's `addresses` rows plus a "current location" detect option.
 */
export function LocationSelector() {
  const [selected, setSelected] = useState(areas[0]);
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        aria-expanded={isOpen}
        className="flex items-center gap-1.5 rounded-full py-1.5 pr-2 text-left"
      >
        <MapPin size={16} className="shrink-0 text-brand-600" />
        <div className="min-w-0">
          <p className="text-[11px] leading-none text-ink-muted">Delivering to</p>
          <p className="mt-0.5 truncate text-sm leading-none font-medium text-ink">
            {selected}
          </p>
        </div>
        <ChevronDown
          size={14}
          className={`shrink-0 text-ink-muted transition-transform ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <div
              className="fixed inset-0 z-40"
              onClick={() => setIsOpen(false)}
              aria-hidden
            />
            <motion.ul
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.15 }}
              className="absolute top-full left-0 z-50 mt-2 w-72 overflow-hidden rounded-2xl border border-border bg-white py-2 shadow-lg"
            >
              {areas.map((area) => (
                <li key={area}>
                  <button
                    type="button"
                    onClick={() => {
                      setSelected(area);
                      setIsOpen(false);
                    }}
                    className="flex w-full items-center justify-between px-4 py-2.5 text-left text-sm text-ink hover:bg-brand-50"
                  >
                    {area}
                    {selected === area && <Check size={15} className="text-brand-600" />}
                  </button>
                </li>
              ))}
            </motion.ul>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
