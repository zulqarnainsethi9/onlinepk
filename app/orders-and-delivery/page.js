import InfoPage from "@/components/content/InfoPage";
import ButtonLink from "@/components/ui/ButtonLink";
import { siteConfig } from "@/data/site";

export const metadata = {
  title: "Orders & Delivery",
  description: `How ordering, order confirmation, delivery and order tracking work at ${siteConfig.name}.`,
  alternates: { canonical: "/orders-and-delivery" },
};

const { contact } = siteConfig;

const sections = [
  {
    heading: "How ordering works",
    steps: [
      "Choose your earbuds and add them to your cart. Prices are shown in PKR.",
      "Go to checkout and enter your name, phone number, city and delivery address.",
      "Place the order. You will see an order number that starts with \"OA-\". Keep it for tracking.",
      "We contact you on WhatsApp or by phone to confirm your order, delivery address and any delivery charges.",
      "Once confirmed, your order is packed and handed over for delivery.",
    ],
  },
  {
    heading: "Order statuses",
    paragraphs: [
      "You can check your order at any time on our Track page using your order number. These are the statuses you may see:",
    ],
    list: [
      "New: we have received your order and will contact you to confirm it.",
      "Confirmed: your details have been verified and the order is being prepared.",
      "Packed: your parcel is packed and ready to be handed over for delivery.",
      "Shipped: your parcel is on its way.",
      "Delivered: your parcel has been delivered.",
      "Cancelled: the order was cancelled. If you did not expect this, please contact us.",
    ],
  },
  {
    heading: "Delivery charges and timing",
    paragraphs: [
      "Delivery charges and the expected delivery time depend on your city, and are confirmed with you when we verify your order, before anything is dispatched. If you want delivery details confirmed straight away, send us your order number on WhatsApp after checkout.",
    ],
  },
  {
    heading: "If something is wrong with your order",
    paragraphs: [
      `If your item arrives damaged, faulty, or different from what you ordered, contact us as soon as possible with your order number and a few photos. Email ${contact.email} or message us on WhatsApp at ${contact.phone}, and we will review it and explain the options.`,
    ],
  },
  {
    heading: "Changing or cancelling an order",
    paragraphs: [
      "Need to change your address or cancel? Message us on WhatsApp with your order number as early as possible. Changes are easiest before the order is packed.",
    ],
  },
];

export default function OrdersAndDeliveryPage() {
  return (
    <InfoPage
      eyebrow="Help"
      title="Orders & Delivery"
      intro="Everything you need to know about ordering, confirmation, delivery and tracking."
      updated="2026-11-30"
      sections={sections}
    >
      <div className="flex flex-col gap-3 pt-4 sm:flex-row">
        <ButtonLink href="/track-parcel">Track an order</ButtonLink>
        <ButtonLink href="/contact" variant="outline">
          Contact us
        </ButtonLink>
      </div>
    </InfoPage>
  );
}
