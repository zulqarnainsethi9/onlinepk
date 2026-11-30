import Script from "next/script";

export const ADSENSE_CLIENT = "ca-pub-8468573803848359";

/**
 * Loads the Google AdSense script.
 *
 * Only render this on screens that carry real publisher content (home, shop,
 * product pages, guides, about, FAQ). Do NOT render it on checkout, order
 * tracking, contact/legal pages, loading states, empty states, or 404 pages:
 * AdSense policy forbids Google-served ads on screens without publisher
 * content or screens used for navigation, alerts or other behavioral purposes.
 */
export default function AdSense() {
  return (
    <Script
      id="adsense"
      async
      strategy="afterInteractive"
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`}
      crossOrigin="anonymous"
    />
  );
}
