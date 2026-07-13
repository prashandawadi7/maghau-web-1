"use client";

import { Container } from "@/components/ui/Container";
import { useAuth } from "@/hooks/useAuth";
import { motion } from "framer-motion";

function firstName(fullName: string | null | undefined) {
  return fullName?.split(" ")[0] ?? null;
}

export function WelcomeSection() {
  const { profile, isLoading } = useAuth();
  const name = firstName(profile?.full_name);

  return (
    <section className="pt-6">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <h1 className="text-xl font-semibold text-ink sm:text-2xl">
            {isLoading ? "Welcome to MAGHAU" : name ? `Hi ${name}, what do you need today?` : "Welcome to MAGHAU"}
          </h1>
          <p className="mt-1 text-sm text-ink-muted">
            Fresh groceries and daily essentials, delivered in minutes.
          </p>
        </motion.div>
      </Container>
    </section>
  );
}
