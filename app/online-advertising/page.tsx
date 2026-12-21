import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import FeatureGrid from "@/components/FeatureGrid";
import GoodFitCTA from "@/components/GoodFitCTA";

export const metadata: Metadata = { title: "Online Advertising" };

export default function OnlineAdvertising() {
  return (
    <>
      <PageHero title="Online Advertising" subtitle="Grow your business by positioning and expanding your brand, to get leads and make more sales by investing in the right type of ads, and optimizing your budget to get a great return on your investment!" image="/images/service-online-ads.jpg" alt="Phone and tablet showing Instagram" />
      <section className="py-20">
        <div className="container-x">
          <FeatureGrid items={[
            { title: "Facebook Ads", text: "Designed to achieve your goals at the lowest cost", image: "/images/ads-facebook.jpg", alt: "Facebook on a phone" },
            { title: "Google Ads", text: "Based on keywords and market research. Ads optimized for Google Search, Display and YouTube formats", image: "/images/ads-google.jpg", alt: "Google search on a phone" },
            { title: "Instagram Ads", text: "Campaigns designed to expand your brand and attract new customers", image: "/images/ads-instagram.jpg", alt: "Instagram on a phone" },
            { title: "Analytics and Insights", text: "Easy to understand reports, to make better decisions on advertising spend", image: "/images/ads-analytics.jpg", alt: "Statistics on a laptop" },
          ]} />
        </div>
      </section>
      <GoodFitCTA />
    </>
  );
}
