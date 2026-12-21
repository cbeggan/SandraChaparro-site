import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: { globalNotFound: true },
  async redirects() {
    return [
      // Old Wix URLs that might be bookmarked or indexed.
      { source: "/home", destination: "/", permanent: true },
      { source: "/faq", destination: "/digitalmarketingconsultant", permanent: true },
      { source: "/contact", destination: "/contact-us", permanent: true },
      { source: "/pages-sitemap.xml", destination: "/sitemap.xml", permanent: true },
      // Spanish pages moved from English slugs to Spanish ones.
      { source: "/es/services", destination: "/es/servicios", permanent: true },
      { source: "/es/ecommerce-implementations", destination: "/es/implementacion-ecommerce", permanent: true },
      { source: "/es/online-advertising", destination: "/es/publicidad-online", permanent: true },
      { source: "/es/business-growth-strategy", destination: "/es/consultoria-estrategia-digital", permanent: true },
      { source: "/es/about-me", destination: "/es/sobre-mi", permanent: true },
      { source: "/es/contact-us", destination: "/es/contacto", permanent: true },
      { source: "/es/digitalmarketingconsultant", destination: "/es/preguntas-frecuentes", permanent: true },
      { source: "/es/free-discovery-call", destination: "/es/llamada-de-descubrimiento", permanent: true },
      { source: "/es/privacypolicy", destination: "/es/politica-de-privacidad", permanent: true },
    ];
  },
};

export default nextConfig;
