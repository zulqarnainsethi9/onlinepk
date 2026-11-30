import AdSense from "@/components/ads/AdSense";
import CallToAction from "@/components/home/CallToAction";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import Hero from "@/components/home/Hero";
import LatestGuides from "@/components/home/LatestGuides";
import OrderSteps from "@/components/home/OrderSteps";
import TrustBar from "@/components/home/TrustBar";
import { siteConfig } from "@/data/site";

export const metadata = {
  title: "Home",
  description: siteConfig.description,
};

export default function HomePage() {
  return (
    <>
      <AdSense />
      <Hero />
      <TrustBar />
      <FeaturedProducts />
      <OrderSteps />
      <LatestGuides />
      <CallToAction />
    </>
  );
}
