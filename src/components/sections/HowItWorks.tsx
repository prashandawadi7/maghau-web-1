"use client";

import { fadeUp, staggerContainer, viewportOnce } from "@/animations/variants";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { motion } from "framer-motion";
import { Package, ShoppingCart, Truck } from "lucide-react";

const steps = [
  {
    icon: ShoppingCart,
    step: "Order",
    description: "Browse the app and add what you need to your cart — takes less than a minute.",
  },
  {
    icon: Package,
    step: "We Pack",
    description: "The nearest partner store hand-picks and packs your order the moment it comes in.",
  },
  {
    icon: Truck,
    step: "We Deliver",
    description: "A MAGHAU rider is dispatched instantly and brings it straight to your door.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="How It Works"
          title="Three steps. That's it."
          description="No lines, no waiting rooms — just order, and it's on its way."
        />

        <motion.div
          variants={staggerContainer(0.15)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="relative mt-16 grid grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-6"
        >
          {/* Connecting line, desktop only */}
          <div
            aria-hidden
            className="absolute top-8 right-0 left-0 hidden h-px bg-border sm:block"
          />

          {steps.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.step}
                variants={fadeUp}
                className="relative flex flex-col items-center text-center"
              >
                <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full bg-brand-600 text-white shadow-sm shadow-brand-600/30">
                  <Icon size={26} />
                </div>
                <span className="mt-5 text-xs font-semibold tracking-wide text-brand-600 uppercase">
                  Step {index + 1}
                </span>
                <h3 className="mt-1 text-xl font-semibold text-ink">{item.step}</h3>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-ink-muted">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </Container>
    </section>
  );
}
