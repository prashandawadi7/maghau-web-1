"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface PasswordStrengthMeterProps {
  password: string;
}

const rules = [
  { test: (p: string) => p.length >= 8, label: "8+ characters" },
  { test: (p: string) => /[A-Z]/.test(p) && /[a-z]/.test(p), label: "Upper & lowercase" },
  { test: (p: string) => /[0-9]/.test(p), label: "A number" },
  { test: (p: string) => /[^a-zA-Z0-9]/.test(p), label: "A special character" },
];

/**
 * Live visual feedback while typing a password, mirroring the rules in
 * schemas/auth.ts's passwordSchema. Purely UX sugar — the Zod schema is
 * still the actual source of truth/enforcement, both client and server side.
 */
export function PasswordStrengthMeter({ password }: PasswordStrengthMeterProps) {
  const passedCount = rules.filter((r) => r.test(password)).length;
  const strength = password.length === 0 ? 0 : passedCount / rules.length;

  const strengthColor =
    strength <= 0.25
      ? "bg-red-400"
      : strength <= 0.5
        ? "bg-amber-400"
        : strength < 1
          ? "bg-brand-400"
          : "bg-brand-600";

  if (!password) return null;

  return (
    <div className="mt-2 flex flex-col gap-2">
      <div className="flex h-1.5 gap-1.5">
        {rules.map((_, i) => (
          <div key={i} className="flex-1 overflow-hidden rounded-full bg-border">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: i < passedCount ? "100%" : "0%" }}
              transition={{ duration: 0.25 }}
              className={cn("h-full", strengthColor)}
            />
          </div>
        ))}
      </div>
      <ul className="flex flex-wrap gap-x-4 gap-y-1">
        {rules.map((rule) => {
          const passed = rule.test(password);
          return (
            <li
              key={rule.label}
              className={cn(
                "text-xs transition-colors",
                passed ? "text-brand-600" : "text-ink-muted",
              )}
            >
              {passed ? "✓" : "·"} {rule.label}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
