import type { Metadata } from "next";
import { Poppins, Questrial } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import JsonLd from "@/components/JsonLd";
import { site } from "@/lib/site";

const business = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Sandra Chaparro - Digital Strategy Consultant",
  url: site.url,
  image: `${site.url}/images/sandra-portrait.jpg`,
  description: site.description,
  email: site.email,
  telephone: site.phone,
  address: { "@type": "PostalAddress", streetAddress: "CNN Building, Dubai Media City", addressLocality: "Dubai", addressCountry: "AE" },
  areaServed: "Worldwide",
  sameAs: [...site.social.map((s) => s.href), site.linkedinProfile],
  founder: { "@type": "Person", name: site.name, jobTitle: "Ecommerce and Digital Marketing Expert" },
};

const poppins = Poppins({ subsets: ["latin"], weight: ["200", "400", "600"], variable: "--font-poppins" });
const questrial = Questrial({ subsets: ["latin"], weight: "400", variable: "--font-questrial" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  icons: { icon: "/favicon.png" },
  openGraph: { siteName: site.name, type: "website", images: ["/images/sandra-portrait.jpg"] },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "./" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${poppins.variable} ${questrial.variable}`}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
        <JsonLd data={business} />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
