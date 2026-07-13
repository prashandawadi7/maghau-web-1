import Script from "next/script";

/**
 * GA4 via next/script with strategy="afterInteractive" — loads after the
 * page is interactive so analytics never blocks first paint or hydration.
 * Renders nothing when NEXT_PUBLIC_GA_ID isn't set, so this is safe to
 * mount unconditionally in the root layout.
 */
export function GoogleAnalytics() {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  if (!gaId) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${gaId}');
        `}
      </Script>
    </>
  );
}
