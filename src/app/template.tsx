"use client";

import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { motion } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Next.js re-mounts template.tsx (unlike layout.tsx) on every navigation
 * within the same route segment, which is what makes a page transition
 * possible at all — a plain layout.tsx wrapping {children} never
 * re-triggers an "enter" animation since React just re-renders in place.
 *
 * Kept intentionally subtle (a quick fade + tiny rise) rather than a
 * dramatic slide/wipe — the goal is "feels considered," not "makes you
 * wait to read the page," which is exactly the trap a heavier transition
 * falls into on a site that's also chasing a 95+ performance score.
 */
export default function Template({ children }: { children: ReactNode }) {
  const prefersReducedMotion = usePrefersReducedMotion();

  if (prefersReducedMotion) {
    return <>{children}</>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}
