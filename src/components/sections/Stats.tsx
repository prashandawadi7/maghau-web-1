"use client";

import { fadeUp, staggerContainer, viewportOnce } from "@/animations/variants";
import { AnimatedCounter } from "@/components/shared/AnimatedCounter";
import { Container } from "@/components/ui/Container";
import { motion } from "framer-motion";

const stats = [
  { value: 15, suffix: " min", label: "Average delivery time" },
  { value: 500, suffix: "+", label: "Products available" },
  { value: 50, suffix: "+", label: "Partner stores" },
  { value: 10, suffix: "", label: "Wards covered in Bharatpur" },
];

/**
 * Placeholder figures for a pre-launch platform — round, defensible
 * numbers (delivery time target, catalog size, initial store count)
 * rather than invented precision like "50,342 orders delivered," which
 * would misrepresent a site that hasn't processed real transactions yet.
 */
export function Stats() {
  return (
    <section className="border-y border-border bg-brand-50/30 py-12">
      <Container>
        <motion.div
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-2 gap-8 sm:grid-cols-4"
        >
          {stats.map((stat) => (
            <motion.div key={stat.label} variants={fadeUp} className="text-center">
              <p className="text-3xl font-semibold tracking-tight text-brand-600 sm:text-4xl">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-1.5 text-xs text-ink-muted sm:text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
