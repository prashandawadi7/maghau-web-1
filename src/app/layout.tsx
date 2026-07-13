import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import dynamic from "next/dynamic";
import { siteConfig } from "@/config/site";
import { Analytics } from "@/components/analytics/Analytics";
import { JsonLd } from "@/components/seo/JsonLd";
import { AppLoadingScreen } from "@/components/shared/AppLoadingScreen";
import { ScrollProgressBar } from "@/components/shared/ScrollProgressBar";
import { ServiceWorkerRegistration } from "@/components/ServiceWorkerRegistration";
import { GlobalSearchProvider } from "@/context/GlobalSearchContext";
import { LocaleProvider } from "@/context/LocaleContext";
import { organizationSchema } from "@/lib/seo";
import "./globals.css";

// Code-split: the search palette is only ever needed after a user
// action (Cmd+K or the search button), never for first paint — loading
// it eagerly would cost every visitor bundle size for a feature most
// won't touch on their first render.
const GlobalSearch = dynamic(
  () => import("@/components/search/GlobalSearch").then((mod) => mod.GlobalSearch),
);

// next/font self-hosts Google Fonts at build time — no layout shift, no
// external network request at runtime. Swap/add a display font here later.
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "MAGHAU",
    "quick commerce Nepal",
    "grocery delivery Bharatpur",
    "Chitwan delivery app",
    "instant delivery Nepal",
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  alternates: {
    canonical: siteConfig.url,
  },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    title: siteConfig.name,
    description: siteConfig.description,
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/brand/maghau-icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/brand/maghau-icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    apple: "/brand/apple-touch-icon.png",
  },
  // Search Console (and other) ownership verification — inert until the
  // corresponding env var is set, so this is safe to ship before you
  // have the real codes.
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#16A34A",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased">
        {/* Accessibility: lets keyboard users jump straight past the nav
            to page content. Visually hidden until focused. */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[200] focus:rounded-lg focus:bg-brand-600 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to content
        </a>

        <JsonLd data={organizationSchema()} />

        <ScrollProgressBar />

        <LocaleProvider>
          <GlobalSearchProvider>
            {children}
            <GlobalSearch />
          </GlobalSearchProvider>
        </LocaleProvider>

        <Analytics />
        <ServiceWorkerRegistration />
        <AppLoadingScreen />
      </body>
    </html>
  );
}
