import InfoPage from "@/components/content/InfoPage";
import { siteConfig } from "@/data/site";

export const metadata = {
  title: "Privacy Policy",
  description: `How ${siteConfig.name} collects, uses and protects your information, including cookies and advertising.`,
  alternates: { canonical: "/privacy-policy" },
};

const { name, contact, url } = siteConfig;

const sections = [
  {
    heading: "Who we are",
    paragraphs: [
      `${name} (${url}) is an online store selling wireless earbuds and everyday electronics accessories in Pakistan. This policy explains what information we collect when you use our website, how we use it, and the choices you have.`,
    ],
  },
  {
    heading: "Information you give us",
    paragraphs: [
      "When you place an order on our checkout page, we collect the details needed to confirm and deliver it:",
    ],
    list: [
      "Your full name",
      "Your phone number",
      "Your city and delivery address",
      "Any order note you choose to add",
      "The products, quantities and prices in your order",
    ],
  },
  {
    paragraphs: [
      "If you contact us by email or WhatsApp, we receive the information you include in your message, along with your email address or phone number.",
    ],
  },
  {
    heading: "How we use your information",
    list: [
      "To process, confirm and deliver your order.",
      "To contact you about your order, for example to confirm delivery details on WhatsApp or by phone.",
      "To let you check your order status with your order number on our Track page.",
      "To answer your questions and provide customer support.",
      "To keep records required for normal business and accounting purposes.",
    ],
  },
  {
    paragraphs: [
      "We do not sell your personal information. We share order details only with people and services that need them to fulfil your order, such as a courier company delivering your parcel.",
    ],
  },
  {
    heading: "Where your information is stored",
    paragraphs: [
      "Order details are stored using Google Firebase (Cloud Firestore), a cloud database service operated by Google. The order tracking page only reveals an order's status, not your personal details, to anyone who enters an order number.",
      "Your shopping cart is saved in your own browser's local storage so it is still there when you return. It is not sent to us until you place an order.",
    ],
  },
  {
    heading: "Cookies and advertising",
    paragraphs: [
      "We use Google AdSense to show advertisements on some pages of this website. Google and its partners may use cookies and similar technologies to serve and measure ads.",
    ],
    list: [
      "Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this website or other websites.",
      "Google's use of advertising cookies enables it and its partners to serve ads to you based on your visits to this site and/or other sites on the Internet.",
      "You may opt out of personalised advertising by visiting Google Ads Settings at https://adssettings.google.com. You can also opt out of some third-party vendors' use of cookies for personalised advertising at https://www.aboutads.info/choices.",
      "To learn more about how Google uses information from sites that use its services, visit https://policies.google.com/technologies/partner-sites.",
    ],
  },
  {
    paragraphs: [
      "Ads are never shown on our checkout or order tracking pages. You can block or delete cookies in your browser settings; the store will still work, although ads may be less relevant.",
    ],
  },
  {
    heading: "How long we keep information",
    paragraphs: [
      "We keep order information for as long as needed to fulfil the order, handle any follow-up questions, and meet our record-keeping obligations. You can ask us to delete your information at any time, subject to those obligations.",
    ],
  },
  {
    heading: "Your choices and rights",
    paragraphs: [
      "You can ask us to access, correct or delete the personal information we hold about you. To make a request, contact us using the details below and include your order number if you have one.",
    ],
  },
  {
    heading: "Children",
    paragraphs: [
      "Our website is intended for a general audience and is not directed at children under 13. We do not knowingly collect personal information from children.",
    ],
  },
  {
    heading: "Changes to this policy",
    paragraphs: [
      "We may update this policy from time to time. The date at the top of this page shows when it was last changed.",
    ],
  },
  {
    heading: "Contact us",
    paragraphs: [
      `If you have any questions about this policy or your information, email ${contact.email} or message us on WhatsApp at ${contact.phone}.`,
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <InfoPage
      eyebrow="Legal"
      title="Privacy Policy"
      intro={`Your privacy matters to us. This page explains what ${name} collects and why.`}
      updated="2026-11-30"
      sections={sections}
    />
  );
}
