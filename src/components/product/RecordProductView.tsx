"use client";

import { useRecentlyViewed } from "@/hooks/useRecentlyViewed";
import { useEffect } from "react";

/**
 * Invisible client component that records the current product into
 * recently-viewed history. Split out from the (server) product page so
 * only this sliver needs to be a Client Component — the rest of the
 * page stays server-rendered.
 */
export function RecordProductView({ slug }: { slug: string }) {
  const { recordView } = useRecentlyViewed();

  useEffect(() => {
    recordView(slug);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);

  return null;
}
