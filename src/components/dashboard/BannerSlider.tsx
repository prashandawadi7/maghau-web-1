"use client";

import { Container } from "@/components/ui/Container";
import { banners } from "@/data/banners";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

const AUTO_ROTATE_MS = 5000;

export function BannerSlider() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % banners.length), AUTO_ROTATE_MS);
    return () => clearInterval(id);
  }, []);

  const banner = banners[index];
  if (!banner) return null;

  return (
    <section className="pt-6">
      <Container>
        <div className="relative h-40 overflow-hidden rounded-2xl sm:h-52">
          <AnimatePresence mode="wait">
            <motion.div
              key={banner.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="absolute inset-0 flex flex-col justify-center px-8"
              style={{ background: banner.bg }}
            >
              <h3 className="max-w-xs text-xl font-semibold text-white sm:text-2xl">
                {banner.title}
              </h3>
              <p className="mt-1.5 max-w-xs text-sm text-white/85">{banner.subtitle}</p>
              <a
                href={banner.href}
                className="mt-4 inline-flex w-fit items-center rounded-full bg-white px-4 py-2 text-xs font-semibold text-ink"
              >
                {banner.ctaLabel}
              </a>
            </motion.div>
          </AnimatePresence>

          <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-1.5">
            {banners.map((b, i) => (
              <button
                key={b.id}
                type="button"
                aria-label={`Show banner ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-1.5 rounded-full transition-all ${
                  i === index ? "w-5 bg-white" : "w-1.5 bg-white/50"
                }`}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
