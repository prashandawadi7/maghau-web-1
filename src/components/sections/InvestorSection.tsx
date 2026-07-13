import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { TrendingUp } from "lucide-react";

/**
 * Framed as "for investors" rather than "backed by [names]" — MAGHAU is
 * pre-launch with no funding round to date in this project's own
 * narrative, so a fabricated "backed by" logo wall would misrepresent
 * the company's actual stage. An invitation to inquire is the honest
 * version of this section for where the company actually is.
 */
export function InvestorSection() {
  return (
    <section className="py-20">
      <Container>
        <div className="flex flex-col items-center gap-6 rounded-3xl border border-border bg-ink px-8 py-14 text-center sm:px-16">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10">
            <TrendingUp size={22} className="text-brand-400" />
          </div>
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Building the future of quick-commerce in Nepal
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-white/70 sm:text-base">
              MAGHAU is early — and looking for investors who want to help bring
              reliable, fast delivery to more cities across Nepal. If that&apos;s
              you, we&apos;d like to talk.
            </p>
          </div>
          <Button href="mailto:invest@maghau.com" variant="secondary" size="lg">
            Get in Touch
          </Button>
        </div>
      </Container>
    </section>
  );
}
