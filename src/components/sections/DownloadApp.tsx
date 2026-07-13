"use client";

import { fadeUp, staggerContainer, viewportOnce } from "@/animations/variants";
import { Container } from "@/components/ui/Container";
import { motion } from "framer-motion";
import { Apple, Smartphone } from "lucide-react";

const stores = [
  { icon: Apple, label: "App Store", platform: "iPhone" },
  { icon: Smartphone, label: "Google Play", platform: "Android" },
];

export function DownloadApp() {
  return (
    <section id="download" className="py-24 sm:py-32">
      <Container>
        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="relative overflow-hidden rounded-3xl bg-brand-600 px-8 py-16 text-center sm:px-16"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.15),transparent_60%)]"
          />

          <motion.h2
            variants={fadeUp}
            className="text-3xl font-semibold tracking-tight text-white sm:text-4xl"
          >
            Get the MAGHAU app
          </motion.h2>
          <motion.p variants={fadeUp} className="mx-auto mt-4 max-w-md text-brand-50">
            Faster checkout, live tracking, and exclusive launch offers — right on your
            phone.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-9 flex flex-wrap items-center justify-center gap-4"
          >
            {stores.map((store) => {
              const Icon = store.icon;
              return (
                <div
                  key={store.label}
                  className="flex items-center gap-3 rounded-2xl border border-white/20 bg-white/10 px-6 py-3 text-left backdrop-blur-sm"
                >
                  <Icon size={26} className="text-white" />
                  <div>
                    <p className="text-[11px] leading-none text-brand-50">
                      Coming soon on
                    </p>
                    <p className="text-sm font-semibold text-white">
                      {store.label} · {store.platform}
                    </p>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
