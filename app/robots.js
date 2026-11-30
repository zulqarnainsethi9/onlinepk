import { siteConfig } from "@/data/site";

export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Transactional screens with no publisher content.
      disallow: ["/checkout", "/track-parcel"],
    },
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
