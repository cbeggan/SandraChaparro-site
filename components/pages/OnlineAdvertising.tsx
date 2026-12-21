import PageHero from "@/components/PageHero";
import FeatureGrid from "@/components/FeatureGrid";
import GoodFitCTA from "@/components/GoodFitCTA";
import ServiceSchema from "@/components/ServiceSchema";
import { prices } from "@/lib/pricing";
import type { Lang } from "@/lib/i18n";

const imgs = ["/images/ads-facebook.jpg", "/images/ads-google.jpg", "/images/ads-instagram.jpg", "/images/ads-analytics.jpg"];

export const adsCopy = {
  en: {
    title: "Online Advertising: Facebook, Instagram & Google Ads",
    sub: "Grow your business by positioning and expanding your brand, to get leads and make more sales by investing in the right type of ads, and optimizing your budget to get a great return on your investment!",
    heroAlt: "Phone and tablet showing Instagram",
    items: [
      { title: "Facebook Ads", text: "Designed to achieve your goals at the lowest cost", alt: "Facebook on a phone" },
      { title: "Google Ads", text: "Based on keywords and market research. Ads optimized for Google Search, Display and YouTube formats", alt: "Google search on a phone" },
      { title: "Instagram Ads", text: "Campaigns designed to expand your brand and attract new customers", alt: "Instagram on a phone" },
      { title: "Analytics and Insights", text: "Easy to understand reports, to make better decisions on advertising spend", alt: "Statistics on a laptop" },
    ],
  },
  es: {
    title: "Publicidad Online: Facebook, Instagram y Google Ads",
    sub: "Haz crecer tu negocio posicionando y ampliando tu marca: consigue clientes potenciales y más ventas invirtiendo en el tipo de anuncio adecuado y optimizando tu presupuesto para obtener un gran retorno de inversión.",
    heroAlt: "Teléfono y tableta mostrando Instagram",
    items: [
      { title: "Anuncios en Facebook", text: "Diseñados para alcanzar tus objetivos al menor coste", alt: "Facebook en un teléfono" },
      { title: "Google Ads", text: "Basados en palabras clave y estudios de mercado. Anuncios optimizados para Búsqueda, Display y YouTube", alt: "Búsqueda de Google en un teléfono" },
      { title: "Anuncios en Instagram", text: "Campañas diseñadas para ampliar tu marca y atraer nuevos clientes", alt: "Instagram en un teléfono" },
      { title: "Analítica e insights", text: "Informes fáciles de entender para decidir mejor tu inversión publicitaria", alt: "Estadísticas en un portátil" },
    ],
  },
};

export default function OnlineAdvertising({ lang }: { lang: Lang }) {
  const t = adsCopy[lang];
  return (
    <>
      <ServiceSchema page="ads" lang={lang} price={prices.ads} />
      <PageHero title={t.title} subtitle={t.sub} image="/images/service-online-ads.jpg" alt={t.heroAlt} />
      <section className="py-20">
        <div className="container-x">
          <FeatureGrid items={imgs.map((image, i) => ({ image, ...t.items[i] }))} />
        </div>
      </section>
      <GoodFitCTA lang={lang} />
    </>
  );
}
