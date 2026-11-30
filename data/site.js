export const siteConfig = {
  name: "OnlineAccessories",
  tagline: "Everyday wireless audio, delivered with care.",
  description:
    "OnlineAccessories is an online electronics storefront focused on convenient access to wireless earbuds and everyday technology accessories.",
  url: "https://onlineaccessories.pk",
  currency: "PKR",
  locale: "en-PK",
  contact: {
    email: "onlineAccessories03@gmail.com",
    phone: "+92 316 6566517",
    phoneRaw: "923166566517",
    whatsapp: "923166566517",
    whatsappUrl: "https://wa.me/923166566517",
    hours: "Available for product inquiries",
  },
  navLinks: [
    { label: "Home", href: "/" },
    { label: "Shop", href: "/shop" },
    { label: "Guides", href: "/guides" },
    { label: "About", href: "/about" },
    { label: "Track", href: "/track-parcel" },
    { label: "Contact", href: "/contact" },
  ],
  infoLinks: [
    { label: "FAQ", href: "/faq" },
    { label: "Orders & Delivery", href: "/orders-and-delivery" },
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms of Service", href: "/terms" },
  ],
  announcement: "Wireless earbuds in PKR. Checkout on the site and track your order.",
};

export function getWhatsAppUrl(message = "") {
  const base = siteConfig.contact.whatsappUrl;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}
