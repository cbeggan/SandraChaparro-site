import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import FeatureGrid from "@/components/FeatureGrid";
import GoodFitCTA from "@/components/GoodFitCTA";

export const metadata: Metadata = { title: "eCommerce Implementations" };

export default function Ecommerce() {
  return (
    <>
      <PageHero title="eCommerce Implementations" subtitle="Boost your brand identity and don’t let potential customers pass you by." image="/images/service-ecommerce.jpg" alt="Sandra Chaparro ecommerce implementation" />
      <section className="py-20">
        <div className="container-x">
          <p className="mx-auto mb-12 max-w-3xl text-center text-xl text-navy">I will advise what is the best eCommerce platform solution for you. I’ll help you get your brand exactly where it needs to be — ahead of the rest.</p>
          <FeatureGrid items={[
            { title: "Shopify", text: "Implementation of beautiful templates, great product pages, SEO optimized", image: "/images/platform-shopify.png", alt: "Shopify" },
            { title: "Wix", text: "Amazing templates and available marketing apps to help you with the automation of marketing tasks", image: "/images/platform-wix.jpg", alt: "Wix" },
            { title: "BigCommerce", text: "Another great eCommerce platform with features designed to help you sell more. SEO Optimization included!", image: "/images/platform-bigcommerce.png", alt: "BigCommerce", contain: true },
            { title: "Wordpress", text: "Free templates, perfect for hosting blogs and another great content to drive traffic to your business", image: "/images/platform-wordpress.jpg", alt: "WordPress" },
          ]} />
        </div>
      </section>
      <GoodFitCTA />
    </>
  );
}
