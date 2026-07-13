"use client";

import { useEffect } from "react";

/**
 * Next.js convention: global-error.tsx is the only boundary that can
 * catch errors thrown by the root layout itself (fonts, providers,
 * etc.) — because of that, it must render its own <html>/<body> rather
 * than relying on layout.tsx, which may be what's broken. Kept
 * deliberately minimal and dependency-free (no Tailwind classes that
 * depend on the app's CSS loading correctly) since this is the last
 * line of defense.
 */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Root layout error:", error);
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "system-ui, -apple-system, sans-serif",
          textAlign: "center",
          padding: "1rem",
          color: "#1F2937",
          background: "#FFFFFF",
        }}
      >
        <div
          style={{
            width: 56,
            height: 56,
            borderRadius: "9999px",
            background: "#16A34A",
            color: "white",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 24,
            fontWeight: 700,
            marginBottom: 24,
          }}
        >
          M
        </div>
        <h1 style={{ fontSize: 28, fontWeight: 600, margin: 0 }}>
          MAGHAU hit a snag
        </h1>
        <p style={{ marginTop: 12, color: "#6B7280", maxWidth: 360 }}>
          Something went wrong loading the app. Please try again.
        </p>
        <button
          onClick={reset}
          style={{
            marginTop: 24,
            background: "#16A34A",
            color: "white",
            border: "none",
            borderRadius: 9999,
            padding: "0.75rem 1.5rem",
            fontSize: 14,
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          Try Again
        </button>
      </body>
    </html>
  );
}
