import type { Metadata } from "next";
import { Poppins, Questrial } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { site } from "@/lib/site";

const poppins = Poppins({ subsets: ["latin"], weight: ["200", "400", "600"], variable: "--font-poppins" });
const questrial = Questrial({ subsets: ["latin"], weight: "400", variable: "--font-questrial" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  icons: { icon: "/favicon.png" },
  openGraph: { siteName: site.name, type: "website", images: ["/images/sandra-portrait.jpg"] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${poppins.variable} ${questrial.variable}`}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
