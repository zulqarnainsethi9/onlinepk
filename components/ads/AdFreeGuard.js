"use client";

import { useEffect } from "react";

/**
 * Render on screens that must never show Google-served ads (checkout, order
 * tracking, contact, legal pages, 404).
 *
 * Next.js navigates client-side, so if a visitor arrives from a content page
 * the AdSense script is still loaded in the document and Auto ads could place
 * ads here. In that case we do a single full reload: the fresh document for
 * this page does not include the AdSense script, so no ads can appear.
 * When the page is opened directly (no script present) this does nothing.
 */
export default function AdFreeGuard() {
  useEffect(() => {
    const adsLoaded =
      typeof window.adsbygoogle !== "undefined" ||
      document.querySelector('script[src*="adsbygoogle.js"]');

    if (adsLoaded) {
      window.location.reload();
    }
  }, []);

  return null;
}
