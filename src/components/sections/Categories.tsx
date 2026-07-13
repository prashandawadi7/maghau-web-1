"use client";

import { fadeUp, staggerContainer, viewportOnce } from "@/animations/variants";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { categories } from "@/data/categories";
import { motion } from "framer-motion";

export function Categories() {
  return (
    <section id="categories" className="bg-brand-50/40 py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="What's on MAGHAU"
          title="Everyday essentials, all in one app"
          description="From fresh produce to last-minute baby care — the categories people reach for most, ready in minutes."
        />

        <motion.div
          variants={staggerContainer(0.06)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4"
        >
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.name}
                variants={fadeUp}
                whileHover={{ y: -4, borderColor: "#16A34A" }}
                className="group flex flex-col items-center gap-3 rounded-2xl border border-border bg-white px-4 py-8 text-center shadow-transparent transition-all hover:shadow-lg hover:shadow-brand-600/5"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-50 transition-transform duration-300 group-hover:scale-110">
                  <Icon size={26} className="text-brand-600" />
                </div>
                <span className="text-sm font-medium text-ink">{category.name}</span>
              </motion.div>
            );
          })}
        </motion.div>
      </Container>
    </section>
  );
}
