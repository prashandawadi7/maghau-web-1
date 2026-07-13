"use client";

import { fadeUp, viewportOnce } from "@/animations/variants";
import { Container } from "@/components/ui/Container";
import { RatingStars } from "@/components/ui/RatingStars";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { testimonials } from "@/data/testimonials";
import { AnimatePresence, motion } from "framer-motion";
import { Quote } from "lucide-react";
import { useEffect, useState } from "react";

const AUTO_ADVANCE_MS = 6000;

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % testimonials.length), AUTO_ADVANCE_MS);
    return () => clearInterval(id);
  }, [prefersReducedMotion]);

  const testimonial = testimonials[index];
  if (!testimonial) return null;

  return (
    <section className="py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="What people are saying"
          title="Loved by early customers and partners"
          description="A few notes from the people already shopping and selling on MAGHAU."
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={fadeUp}
          className="mx-auto mt-14 max-w-2xl"
        >
          <div className="relative rounded-3xl border border-border bg-white p-8 sm:p-10">
            <Quote size={32} className="text-brand-100" aria-hidden />

            <AnimatePresence mode="wait">
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
              >
                <RatingStars rating={testimonial.rating} size={15} className="mt-2" />
                <p className="mt-4 text-lg leading-relaxed text-ink sm:text-xl">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-50 text-sm font-semibold text-brand-700">
                    {testimonial.initials}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-ink">{testimonial.name}</p>
                    <p className="text-xs text-ink-muted">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-6 flex justify-center gap-2">
            {testimonials.map((t, i) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show testimonial from ${t.name}`}
                aria-current={i === index}
                className={`h-1.5 rounded-full transition-all ${
                  i === index ? "w-6 bg-brand-600" : "w-1.5 bg-border"
                }`}
              />
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
