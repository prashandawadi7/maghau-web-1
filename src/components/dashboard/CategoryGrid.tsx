"use client";

import { fadeUp, staggerContainer, viewportOnce } from "@/animations/variants";
import { Container } from "@/components/ui/Container";
import { dashboardCategories } from "@/data/dashboard-categories";
import { motion } from "framer-motion";
import Link from "next/link";

export function CategoryGrid() {
  return (
    <section id="categories" className="py-8">
      <Container>
        <h2 className="mb-4 text-lg font-semibold text-ink sm:text-xl">Shop by Category</h2>

        <motion.div
          variants={staggerContainer(0.04)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-5"
        >
          {dashboardCategories.map((category) => {
            const Icon = category.icon;
            return (
              <motion.div key={category.slug} variants={fadeUp}>
                <Link
                  href={`/search?category=${category.slug}`}
                  className="group flex flex-col items-center gap-2 rounded-2xl border border-border bg-white p-4 text-center transition-colors hover:border-brand-600"
                >
                  <div
                    className="flex h-16 w-full items-center justify-center rounded-xl"
                    style={{ backgroundColor: category.accent }}
                  >
                    <Icon size={26} className="text-ink/60" strokeWidth={1.75} />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-ink sm:text-sm">{category.name}</p>
                    <p className="text-[11px] text-ink-muted">{category.productCount} items</p>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </Container>
    </section>
  );
}
