// One place for every page: its URL in each language, its Google title and description,
// and its breadcrumb label. English URLs are the original Wix ones.
export type PageKey =
  | "home" | "services" | "ecommerce" | "ads" | "consultancy" | "coaching" | "training" | "neuromarketing"
  | "about" | "contact" | "faq" | "discovery" | "privacy";

type Entry = {
  en: { path: string; title: string; description: string; crumb: string };
  es: { path: string; title: string; description: string; crumb: string };
};

export const pages: Record<PageKey, Entry> = {
  home: {
    en: { path: "/", crumb: "Home", title: "Ecommerce & Digital Marketing Consultant in Dubai | Sandra Chaparro",
      description: "Ex-Google and Microsoft consultant helping small businesses sell more online: Shopify and Wix store setup, Facebook, Instagram and Google Ads, strategy and 1:1 coaching. Book a free call." },
    es: { path: "/es", crumb: "Inicio", title: "Consultora de eCommerce y Marketing Digital en Dubái | Sandra Chaparro",
      description: "Consultora ex-Google y Microsoft que ayuda a pequeñas empresas a vender más online: tiendas Shopify y Wix, anuncios en Facebook, Instagram y Google, estrategia y coaching 1:1. Agenda una llamada gratis." },
  },
  services: {
    en: { path: "/services", crumb: "Services", title: "Ecommerce, Online Advertising & Strategy Services",
      description: "Ecommerce store implementation, online advertising and business growth strategy for small and medium businesses, from a Dubai-based consultant with 16 years at Google and Microsoft." },
    es: { path: "/es/servicios", crumb: "Servicios", title: "Servicios de eCommerce, Publicidad Online y Estrategia",
      description: "Implementación de tiendas online, publicidad digital y estrategia de crecimiento para pequeñas y medianas empresas, de una consultora con 16 años en Google y Microsoft." },
  },
  ecommerce: {
    en: { path: "/ecommerce-implementations", crumb: "eCommerce Implementations", title: "Ecommerce Store Setup: Shopify, Wix, BigCommerce & WordPress",
      description: "Get a professional, SEO-optimized online store on Shopify, Wix, BigCommerce or WordPress. Platform advice, beautiful templates and product pages that sell. From US$899." },
    es: { path: "/es/implementacion-ecommerce", crumb: "Implementación de eCommerce", title: "Creación de Tiendas Online: Shopify, Wix, BigCommerce y WordPress",
      description: "Consigue una tienda online profesional y optimizada para SEO en Shopify, Wix, BigCommerce o WordPress. Asesoría de plataforma, plantillas atractivas y fichas de producto que venden." },
  },
  ads: {
    en: { path: "/online-advertising", crumb: "Online Advertising", title: "Facebook, Instagram & Google Ads Management",
      description: "Stop wasting money on ads that don't sell. Facebook, Instagram and Google Ads campaigns built on market research, with clear reports on your return. From US$399." },
    es: { path: "/es/publicidad-online", crumb: "Publicidad Online", title: "Gestión de Anuncios en Facebook, Instagram y Google",
      description: "Deja de gastar en anuncios que no venden. Campañas en Facebook, Instagram y Google Ads basadas en estudios de mercado, con informes claros sobre tu retorno." },
  },
  consultancy: {
    en: { path: "/business-growth-strategy", crumb: "Digital Strategy Consultancy", title: "Digital Strategy & Business Growth Consultancy",
      description: "Personalized consultancy to plan and implement a powerful online and offline sales strategy, or learn to do it yourself with guided coaching. From US$399." },
    es: { path: "/es/consultoria-estrategia-digital", crumb: "Consultoría de Estrategia Digital", title: "Consultoría de Estrategia Digital y Crecimiento",
      description: "Consultoría personalizada para planificar e implementar una estrategia de ventas online y offline potente, o aprender a hacerlo tú con coaching guiado." },
  },
  coaching: {
    en: { path: "/coaching", crumb: "Business Coaching", title: "1:1 Business Coaching for Entrepreneurs",
      description: "1:1 business coaching sessions to evaluate your business ideas, create a business plan and implement growth strategies. Learn to think as a big business. From US$99." },
    es: { path: "/es/coaching", crumb: "Coaching Empresarial", title: "Coaching Empresarial 1:1 para Emprendedores",
      description: "Sesiones de coaching empresarial 1:1 para evaluar tus ideas de negocio, crear un plan de negocio e implementar estrategias de crecimiento." },
  },
  training: {
    en: { path: "/training", crumb: "Digital Marketing Training", title: "Digital Marketing Training for You and Your Team",
      description: "Tailored training sessions for you or your team on the practical side of digital marketing, platforms and tools, customized to your business. From US$499." },
    es: { path: "/es/formacion", crumb: "Formación en Marketing Digital", title: "Formación en Marketing Digital para Ti y Tu Equipo",
      description: "Sesiones de formación a medida para ti o tu equipo sobre los aspectos prácticos del marketing digital, sus plataformas y herramientas." },
  },
  neuromarketing: {
    en: { path: "/neuromarketing", crumb: "Neuromarketing", title: "Neuromarketing Consultancy and Implementation",
      description: "Use neuromarketing techniques to improve the impact of your advertising and the connection customers feel with your brand. From US$499." },
    es: { path: "/es/neuromarketing", crumb: "Neuromarketing", title: "Consultoría e Implementación de Neuromarketing",
      description: "Usa técnicas de neuromarketing para aumentar el impacto de tu publicidad y la conexión de tus clientes con tu marca." },
  },
  about: {
    en: { path: "/about-me", crumb: "About Me", title: "About Sandra Chaparro: Ex-Google & Microsoft Digital Consultant",
      description: "Licensed by Dubai Media City, Sandra Chaparro spent 16 years as a digital business consultant at Google and Microsoft. Now she helps small businesses grow online." },
    es: { path: "/es/sobre-mi", crumb: "Sobre mí", title: "Sobre Sandra Chaparro: Consultora Digital ex-Google y Microsoft",
      description: "Con licencia de Dubai Media City, Sandra Chaparro pasó 16 años como consultora de negocio digital en Google y Microsoft. Hoy ayuda a pequeñas empresas a crecer online." },
  },
  contact: {
    en: { path: "/contact-us", crumb: "Contact", title: "Contact Sandra Chaparro",
      description: "Get in touch about your online store, ads or digital strategy. Send a message, email info@sandrachaparro.com, call or WhatsApp. Based in Dubai Media City." },
    es: { path: "/es/contacto", crumb: "Contacto", title: "Contacta con Sandra Chaparro",
      description: "Escríbeme sobre tu tienda online, tus anuncios o tu estrategia digital. Envía un mensaje, escribe a info@sandrachaparro.com, llama o usa WhatsApp." },
  },
  faq: {
    en: { path: "/digitalmarketingconsultant", crumb: "FAQ", title: "Digital Marketing Consultant FAQ",
      description: "How working with Sandra Chaparro starts, what services she offers beyond ecommerce and ads, and whether she works with established businesses as well as startups." },
    es: { path: "/es/preguntas-frecuentes", crumb: "Preguntas frecuentes", title: "Preguntas Frecuentes sobre la Consultoría de Marketing Digital",
      description: "Cómo empezar a trabajar con Sandra Chaparro, qué servicios ofrece además de eCommerce y anuncios, y si trabaja también con empresas consolidadas." },
  },
  discovery: {
    en: { path: "/free-discovery-call", crumb: "Free Discovery Call", title: "Book a Free Discovery Call",
      description: "Book a free consultation: Sandra reviews your business and online presence, recommends the best approach and shares actionable tips you can use right away." },
    es: { path: "/es/llamada-de-descubrimiento", crumb: "Llamada de descubrimiento", title: "Agenda una Llamada de Descubrimiento Gratis",
      description: "Agenda una consulta gratuita: Sandra revisa tu negocio y tu presencia online, te recomienda el mejor enfoque y te da consejos prácticos para aplicar ya." },
  },
  privacy: {
    en: { path: "/privacypolicy", crumb: "Privacy Policy", title: "Privacy Policy",
      description: "How sandrachaparro.com collects, uses and protects your personal information, and how to access, correct or delete it." },
    es: { path: "/es/politica-de-privacidad", crumb: "Política de privacidad", title: "Política de Privacidad",
      description: "Cómo sandrachaparro.com recopila, utiliza y protege tu información personal, y cómo acceder a ella, corregirla o eliminarla." },
  },
};

export const pageKeys = Object.keys(pages) as PageKey[];

/** Finds the page for a URL path in either language. */
export function pageForPath(pathname: string): { key: PageKey; lang: "en" | "es" } | null {
  const p = pathname !== "/" ? pathname.replace(/\/$/, "") : pathname;
  for (const key of pageKeys) {
    if (pages[key].en.path === p) return { key, lang: "en" };
    if (pages[key].es.path === p) return { key, lang: "es" };
  }
  return null;
}
