import Link from "next/link";
import AdSense from "@/components/ads/AdSense";
import { siteConfig } from "@/data/site";

export const metadata = {
  title: "FAQ",
  description: `Answers to common questions about ordering from ${siteConfig.name} and using wireless earbuds.`,
  alternates: { canonical: "/faq" },
};

const { contact } = siteConfig;

const groups = [
  {
    title: "Ordering",
    items: [
      {
        q: "How do I place an order?",
        a: "Add a product to your cart, open checkout, and enter your name, phone number, city and address. After you place the order you get an order number, and we contact you on WhatsApp or by phone to confirm it.",
      },
      {
        q: "Are the prices final?",
        a: "The price on the product page is the price at checkout, in PKR. Any delivery charge is confirmed with you before your order is dispatched.",
      },
      {
        q: "How do I track my order?",
        a: "Open the Track page and enter your order number (it starts with \"OA-\"). You will see the latest status: New, Confirmed, Packed, Shipped, Delivered or Cancelled.",
      },
      {
        q: "Can I change or cancel my order?",
        a: "Yes. Message us on WhatsApp with your order number as early as possible. Changes are easiest before your order is packed.",
      },
      {
        q: "What if my item arrives damaged or faulty?",
        a: `Contact us as soon as possible at ${contact.email} or on WhatsApp at ${contact.phone} with your order number and photos, and we will help.`,
      },
    ],
  },
  {
    title: "Products & earbuds",
    items: [
      {
        q: "How do you describe product features?",
        a: "We list features as they are printed on each product's packaging and shown in our photos. If something is not on the box, we do not claim it.",
      },
      {
        q: "What is the difference between ANC and ENC?",
        a: "ANC (active noise cancellation) reduces the noise you hear while listening. ENC (environmental noise cancellation) reduces background noise in your microphone so callers hear you more clearly.",
        link: { href: "/guides/anc-vs-enc-explained", label: "Read the full ANC vs ENC guide" },
      },
      {
        q: "Only one earbud is connecting. What should I do?",
        a: "Forget the earbuds in your phone's Bluetooth settings, put both earbuds back in the case, reset them following the leaflet, and pair them again as a new device.",
        link: { href: "/guides/how-to-pair-wireless-earbuds", label: "Step-by-step pairing and reset guide" },
      },
      {
        q: "Will these earbuds work with my iPhone or laptop?",
        a: "Standard Bluetooth earbuds work with iPhones, Android phones and Windows laptops that have Bluetooth. Some brand-specific extras (like automatic device switching) only work within that brand's own products.",
      },
      {
        q: "How can I make the battery last longer?",
        a: "Avoid heat, store the earbuds in their case, use a good Type-C cable and charger, and top up regularly rather than always running the battery flat.",
        link: { href: "/guides/earbuds-care-and-battery-tips", label: "Earbud care and battery tips" },
      },
    ],
  },
];

export default function FaqPage() {
  return (
    <section className="py-14 sm:py-16">
      <AdSense />
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <header className="space-y-4 border-b border-zinc-200 pb-8">
          <p className="text-sm font-medium tracking-wide text-blue-600 uppercase">
            Help
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-zinc-900 sm:text-5xl">
            Frequently asked questions
          </h1>
          <p className="text-lg leading-relaxed text-zinc-600">
            Quick answers about ordering from us and getting the most out of your
            earbuds.
          </p>
        </header>

        <div className="mt-8 space-y-10">
          {groups.map((group) => (
            <section key={group.title}>
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-900">
                {group.title}
              </h2>
              <div className="mt-4 divide-y divide-zinc-200 rounded-2xl border border-zinc-200 bg-white">
                {group.items.map((item) => (
                  <details key={item.q} className="group p-5 sm:p-6">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-zinc-900">
                      {item.q}
                      <span
                        className="text-blue-600 transition-transform group-open:rotate-45"
                        aria-hidden="true"
                      >
                        +
                      </span>
                    </summary>
                    <p className="mt-3 leading-relaxed text-zinc-600">{item.a}</p>
                    {item.link ? (
                      <Link
                        href={item.link.href}
                        className="mt-3 inline-block text-sm font-semibold text-blue-600 hover:underline"
                      >
                        {item.link.label} →
                      </Link>
                    ) : null}
                  </details>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
