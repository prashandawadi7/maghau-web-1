"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/**
 * Fixed progress bar showing how far down the current page the user has
 * scrolled. Uses useSpring to smooth out the raw scroll value — a 1:1
 * mapping feels jittery on fast scrolls/trackpad flicks, the spring
 * reads as intentional and premium instead.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 300,
    damping: 40,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 right-0 left-0 z-[60] h-0.5 origin-left bg-brand-600"
      aria-hidden
    />
  );
}
