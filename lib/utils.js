import { siteConfig } from "@/data/site";

export function formatPrice(amount) {
  if (amount === null || amount === undefined) {
    return "Price on request";
  }

  return new Intl.NumberFormat(siteConfig.locale, {
    style: "currency",
    currency: siteConfig.currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

export function formatDate(isoDate) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${isoDate}T00:00:00Z`));
}
