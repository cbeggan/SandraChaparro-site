import JsonLd from "./JsonLd";
import { site } from "@/lib/site";
import { pages, type PageKey } from "@/lib/pages";
import type { Lang } from "@/lib/i18n";
import type { Price } from "@/lib/pricing";

// Tells Google what the service is, who provides it and its starting price.
export default function ServiceSchema({ page, lang, price }: { page: PageKey; lang: Lang; price: Price }) {
  const p = pages[page][lang];
  const offer = (currency: string, amount: number) => ({
    "@type": "Offer",
    priceCurrency: currency,
    priceSpecification: { "@type": "PriceSpecification", minPrice: amount, priceCurrency: currency },
    url: `${site.url}${p.path}`,
  });
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Service",
        name: p.crumb,
        description: p.description,
        url: `${site.url}${p.path}`,
        inLanguage: lang,
        areaServed: "Worldwide",
        provider: { "@type": "ProfessionalService", name: "Sandra Chaparro - Digital Strategy Consultant", url: site.url },
        offers: [offer("USD", price.usd), offer("EUR", price.eur)],
      }}
    />
  );
}
