import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import { MetaPixel } from "@/components/analytics/MetaPixel";
import { MicrosoftClarity } from "@/components/analytics/MicrosoftClarity";

/**
 * Every tracking integration MAGHAU uses, in one place. Each child
 * component independently no-ops when its env var isn't set (see
 * .env.example), so this is safe to render unconditionally — nothing
 * loads until real tracking IDs are added, and adding one later is a
 * config change, not a code change.
 *
 * Google Search Console doesn't need a script — it's verified via the
 * `verification.google` meta tag in app/layout.tsx's metadata export.
 */
export function Analytics() {
  return (
    <>
      <GoogleAnalytics />
      <MetaPixel />
      <MicrosoftClarity />
    </>
  );
}
