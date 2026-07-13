"use client";

import { fadeUp, staggerContainer, viewportOnce } from "@/animations/variants";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { features } from "@/data/features";
import { motion } from "framer-motion";

export function Features() {
  return (
    <section id="features" className="py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Why MAGHAU"
          title="Built for speed, trusted for quality"
          description="Every part of the experience is designed around one goal: getting you what you need, fast and reliably."
        />

        <motion.div
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3"
        >
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                variants={fadeUp}
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="group rounded-2xl border border-border bg-white p-7 transition-shadow hover:border-brand-200 hover:shadow-lg hover:shadow-brand-600/5"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 transition-transform duration-300 group-hover:scale-110">
                  <Icon size={22} className="text-brand-600" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-ink">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </Container>
    </section>
  );
}
