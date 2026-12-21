import PageHero from "@/components/PageHero";
import FeatureGrid from "@/components/FeatureGrid";
import GoodFitCTA from "@/components/GoodFitCTA";
import ServiceSchema from "@/components/ServiceSchema";
import { prices } from "@/lib/pricing";
import type { Lang } from "@/lib/i18n";

const imgs = [
  { image: "/images/platform-shopify.png", alt: "Shopify" },
  { image: "/images/platform-wix.jpg", alt: "Wix" },
  { image: "/images/platform-bigcommerce.png", alt: "BigCommerce", contain: true },
  { image: "/images/platform-wordpress.jpg", alt: "WordPress" },
];

export const ecommerceCopy = {
  en: {
    title: "eCommerce Implementations: Shopify, Wix, BigCommerce & WordPress",
    sub: "Boost your brand identity and don’t let potential customers pass you by.",
    lead: "I will advise you on the best eCommerce platform for your business. I’ll help you get your brand exactly where it needs to be — ahead of the rest.",
    items: [
      { title: "Shopify", text: "Implementation of beautiful templates, great product pages, SEO optimized" },
      { title: "Wix", text: "Amazing templates and available marketing apps to help you with the automation of marketing tasks" },
      { title: "BigCommerce", text: "Another great eCommerce platform with features designed to help you sell more. SEO Optimization included!" },
      { title: "Wordpress", text: "Free templates, perfect for hosting blogs and other great content to drive traffic to your business" },
    ],
  },
  es: {
    title: "Implementación de eCommerce: Shopify, Wix, BigCommerce y WordPress",
    sub: "Refuerza la identidad de tu marca y no dejes escapar a clientes potenciales.",
    lead: "Te asesoro sobre la mejor plataforma de eCommerce para tu negocio y te ayudo a llevar tu marca exactamente donde debe estar: por delante del resto.",
    items: [
      { title: "Shopify", text: "Implementación de plantillas atractivas y páginas de producto excelentes, optimizadas para SEO" },
      { title: "Wix", text: "Plantillas increíbles y apps de marketing que te ayudan a automatizar tus tareas de marketing" },
      { title: "BigCommerce", text: "Otra gran plataforma de eCommerce con funciones pensadas para vender más. ¡Optimización SEO incluida!" },
      { title: "WordPress", text: "Plantillas gratuitas, perfectas para blogs y otros contenidos que atraen tráfico a tu negocio" },
    ],
  },
};

export default function Ecommerce({ lang }: { lang: Lang }) {
  const t = ecommerceCopy[lang];
  return (
    <>
      <ServiceSchema page="ecommerce" lang={lang} price={prices.ecommerce} />
      <PageHero title={t.title} subtitle={t.sub} image="/images/service-ecommerce.jpg" alt={t.title} />
      <section className="py-20">
        <div className="container-x">
          <p className="mx-auto mb-12 max-w-3xl text-center text-xl text-navy">{t.lead}</p>
          <FeatureGrid items={imgs.map((m, i) => ({ ...m, ...t.items[i] }))} />
        </div>
      </section>
      <GoodFitCTA lang={lang} />
    </>
  );
}
