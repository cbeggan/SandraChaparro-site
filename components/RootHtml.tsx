import { Poppins, Questrial } from "next/font/google";
import "@/app/globals.css";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import JsonLd from "./JsonLd";
import SiteShell from "./SiteShell";
import { site } from "@/lib/site";
import type { Lang } from "@/lib/i18n";

const poppins = Poppins({ subsets: ["latin"], weight: ["200", "400", "600"], variable: "--font-poppins" });
const questrial = Questrial({ subsets: ["latin"], weight: "400", variable: "--font-questrial" });

const business = (lang: Lang) => ({
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${site.url}/#business`,
  name: "Sandra Chaparro - Digital Strategy Consultant",
  url: site.url,
  logo: `${site.url}/images/lightbulb.png`,
  image: `${site.url}/images/sandra-portrait.jpg`,
  description: site.description,
  email: site.email,
  telephone: site.phone,
  priceRange: "US$99 - US$899",
  address: { "@type": "PostalAddress", streetAddress: "CNN Building, Dubai Media City", addressLocality: "Dubai", addressCountry: "AE" },
  areaServed: "Worldwide",
  availableLanguage: ["English", "Spanish"],
  inLanguage: lang,
  sameAs: [...site.social.map((s) => s.href), site.linkedinProfile],
  founder: {
    "@type": "Person",
    name: site.name,
    jobTitle: "Ecommerce and Digital Marketing Expert",
    sameAs: [site.linkedinProfile],
    worksFor: { "@id": `${site.url}/#business` },
  },
});

export default function RootHtml({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={lang} className={`${poppins.variable} ${questrial.variable}`}>
      <body>
        <SiteShell lang={lang}>{children}</SiteShell>
        <JsonLd data={business(lang)} />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
