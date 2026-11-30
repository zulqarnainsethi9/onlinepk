import InfoPage from "@/components/content/InfoPage";
import { siteConfig } from "@/data/site";

export const metadata = {
  title: "Terms of Service",
  description: `The terms that apply when you browse or order from ${siteConfig.name}.`,
  alternates: { canonical: "/terms" },
};

const { name, contact } = siteConfig;

const sections = [
  {
    heading: "About these terms",
    paragraphs: [
      `These terms apply when you use the ${name} website or place an order with us. By using the site you agree to them. If you do not agree, please do not use the site.`,
    ],
  },
  {
    heading: "Products and descriptions",
    paragraphs: [
      "We try to describe every product accurately. Features are listed as they appear on the product packaging and in our product photos. Colours may look slightly different depending on your screen.",
      "Product names on our store are the names printed on the packaging. Unless clearly stated, our products are not made by, endorsed by, or affiliated with any other brand whose product names may sound similar.",
    ],
  },
  {
    heading: "Prices",
    paragraphs: [
      "All prices are shown in Pakistani rupees (PKR). The price shown on a product page is the price used at checkout. Any delivery charges are confirmed with you before your order is dispatched. We may change prices at any time, but changes will not affect orders already confirmed.",
    ],
  },
  {
    heading: "Placing and confirming orders",
    paragraphs: [
      "When you place an order, you receive an order number. Your order is confirmed when we contact you, usually on WhatsApp or by phone, to verify your details. We may decline or cancel an order, for example if a product is out of stock, if we cannot reach you to confirm, or if the details provided appear incorrect. If an order is cancelled, we will let you know.",
    ],
  },
  {
    heading: "Delivery",
    paragraphs: [
      "Delivery details and charges are confirmed with you after checkout. You can follow your order's progress on our Track page. See our Orders & Delivery page for more information.",
    ],
  },
  {
    heading: "Problems with your order",
    paragraphs: [
      `If an item arrives damaged, faulty or different from what you ordered, contact us as soon as possible at ${contact.email} or on WhatsApp at ${contact.phone} with your order number and photos of the item. We will review the issue and explain the options available.`,
    ],
  },
  {
    heading: "Using our website",
    list: [
      "Do not misuse the site, attempt to interfere with its operation, or access it by automated means that place an unreasonable load on it.",
      "Do not place orders using someone else's details without their permission.",
      "Content on this site, including text, guides and our own photos, may not be copied for commercial use without permission.",
    ],
  },
  {
    heading: "Advertising and third-party links",
    paragraphs: [
      "Some pages display advertisements served by Google. We are not responsible for the content of third-party ads or websites linked from our site. Please see our Privacy Policy for how advertising cookies are used.",
    ],
  },
  {
    heading: "Limitation of liability",
    paragraphs: [
      "Our guides are general information to help you choose and use products; they are not professional advice. To the extent permitted by law, we are not liable for indirect losses arising from use of the site. Nothing in these terms limits any rights you have under applicable consumer protection law.",
    ],
  },
  {
    heading: "Changes to these terms",
    paragraphs: [
      "We may update these terms from time to time. The date at the top of this page shows when they were last changed.",
    ],
  },
  {
    heading: "Contact",
    paragraphs: [
      `Questions about these terms? Email ${contact.email} or message us on WhatsApp at ${contact.phone}.`,
    ],
  },
];

export default function TermsPage() {
  return (
    <InfoPage
      eyebrow="Legal"
      title="Terms of Service"
      intro={`The rules for browsing and ordering from ${name}.`}
      updated="2026-11-30"
      sections={sections}
    />
  );
}
