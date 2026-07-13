"use client";

import { fadeUp, staggerContainer } from "@/animations/variants";
import { DeliveryIllustration } from "@/components/shared/DeliveryIllustration";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { useLocale } from "@/context/LocaleContext";
import { motion } from "framer-motion";
import { ArrowRight, Bike, Download } from "lucide-react";

export function Hero() {
  const { t } = useLocale();

  return (
    <section id="home" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-8">
          <motion.div
            variants={staggerContainer(0.12)}
            initial="hidden"
            animate="visible"
          >
            <motion.span
              variants={fadeUp}
              className="inline-flex items-center rounded-full bg-brand-50 px-4 py-1.5 text-sm font-medium text-brand-700"
            >
              {t("hero.eyebrow")}
            </motion.span>

            <motion.h1
              variants={fadeUp}
              className="mt-6 text-4xl font-semibold tracking-tight text-ink sm:text-5xl lg:text-6xl"
            >
              {t("hero.titleLine1")}
              <br />
              <span className="text-brand-600">{t("hero.titleLine2")}</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-6 max-w-lg text-lg leading-relaxed text-ink-muted"
            >
              {t("hero.subtitle")}
            </motion.p>

            <motion.div variants={fadeUp} className="mt-9 flex flex-wrap gap-4">
              <Button href="#download" size="lg" icon={<Download size={18} />}>
                {t("hero.downloadApp")}
              </Button>
              <Button href="/rider" variant="secondary" size="lg" icon={<Bike size={18} />}>
                {t("hero.becomeRider")}
              </Button>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="mt-10 flex items-center gap-6 text-sm text-ink-muted"
            >
              <span className="flex items-center gap-1.5 font-medium text-ink">
                10–20 min
                <ArrowRight size={14} className="text-brand-600" aria-hidden />
              </span>
              {t("hero.deliveryTimeSuffix")}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1], delay: 0.2 }}
            className="relative mx-auto w-full max-w-md lg:max-w-none"
          >
            <DeliveryIllustration />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
