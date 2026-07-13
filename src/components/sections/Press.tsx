import { Container } from "@/components/ui/Container";
import { pressMentions } from "@/data/press";

/**
 * Deliberately understated — a muted logo-wall pattern is standard for
 * startup landing pages, but since MAGHAU has no real press coverage
 * yet, this reads as "recognition as we grow" rather than implying
 * existing endorsements. See data/press.ts for more on that choice.
 */
export function Press() {
  return (
    <section className="border-y border-border bg-white py-14">
      <Container>
        <p className="text-center text-xs font-semibold tracking-wide text-ink-muted uppercase">
          Building visibility as we grow
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-x-12 gap-y-4">
          {pressMentions.map((mention) => (
            <span
              key={mention.id}
              className="grayscale text-sm font-medium text-ink-muted/70 transition-colors hover:text-ink-muted"
            >
              {mention.label}
            </span>
          ))}
        </div>
      </Container>
    </section>
  );
}
