import AdSense from "@/components/ads/AdSense";
import Link from "next/link";
import ButtonLink from "@/components/ui/ButtonLink";
import { siteConfig } from "@/data/site";

export const metadata = {
  title: "About",
  description: `Learn about ${siteConfig.name}, an online electronics storefront for everyday technology accessories.`,
};

export default function AboutPage() {
  return (
    <section className="py-14 sm:py-16">
      <AdSense />
      <div className="mx-auto max-w-3xl space-y-10 px-4 sm:px-6 lg:px-8">
        <div className="space-y-4">
          <p className="text-sm font-medium tracking-wide text-blue-600 uppercase">
            About Us
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-zinc-900 sm:text-5xl">
            A simple online storefront for everyday technology
          </h1>
          <p className="text-lg leading-relaxed text-zinc-600">
            onlineAccessories is an online electronics storefront focused on
            providing convenient access to wireless earbuds and everyday
            technology accessories. We keep the experience clear, mobile-friendly,
            and easy to browse.
          </p>
        </div>

        <div className="space-y-4 rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8">
          <h2 className="text-2xl font-semibold tracking-tight text-zinc-900">
            Our approach to product selection
          </h2>
          <p className="leading-relaxed text-zinc-600">
            We start with a focused catalog so visitors can review products
            carefully. Each listing highlights practical details such as
            pricing, descriptions, and features confirmed by the product
            information we have available.
          </p>
        </div>

        <div className="space-y-4 rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8">
          <h2 className="text-2xl font-semibold tracking-tight text-zinc-900">
            Useful everyday technology
          </h2>
          <p className="leading-relaxed text-zinc-600">
            Our focus is on accessible products people can use every day —
            wireless audio and related accessories presented with honest
            information and a professional shopping experience.
          </p>
        </div>

        <div className="space-y-4 rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8">
          <h2 className="text-2xl font-semibold tracking-tight text-zinc-900">
            Honest product information
          </h2>
          <p className="leading-relaxed text-zinc-600">
            Budget earbuds are often sold with exaggerated claims. We take a
            different approach: every feature on our product pages is listed as
            it is printed on the packaging or visible in our product photos. If
            a feature is not on the box, we do not claim it.
          </p>
          <p className="leading-relaxed text-zinc-600">
            Prices are shown in Pakistani rupees, and the price on the product
            page is the price at checkout. After you order, we confirm your
            details and delivery with you directly on WhatsApp or by phone, and
            you can follow your order with your order number.
          </p>
        </div>

        <div className="space-y-4 rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8">
          <h2 className="text-2xl font-semibold tracking-tight text-zinc-900">
            Help choosing and using your earbuds
          </h2>
          <p className="leading-relaxed text-zinc-600">
            We publish free buying guides and how-tos covering how to choose
            earbuds, the difference between ANC and ENC, how to pair and reset
            earbuds, and how to look after them so the battery lasts. They are
            written to be useful whether or not you buy from us.
          </p>
          <Link
            href="/guides"
            className="inline-block text-sm font-semibold text-blue-600 hover:underline"
          >
            Browse our guides →
          </Link>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/shop">Browse Shop</ButtonLink>
          <ButtonLink href="/contact" variant="outline">
            Contact Us
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
