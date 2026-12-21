import type { Metadata } from "next";
import { site } from "./site";

export type Lang = "en" | "es";
export const LANGS: Lang[] = ["en", "es"];

// English pages keep the original Wix URLs; Spanish pages live under /es.
export function href(lang: Lang, path: string) {
  if (lang === "en") return path;
  return path === "/" ? "/es" : `/es${path}`;
}

export function stripLang(pathname: string) {
  if (pathname === "/es") return "/";
  return pathname.startsWith("/es/") ? pathname.slice(3) : pathname;
}

export const PAGES = [
  "/", "/services", "/ecommerce-implementations", "/online-advertising", "/business-growth-strategy",
  "/about-me", "/contact-us", "/digitalmarketingconsultant", "/free-discovery-call", "/privacypolicy",
];

export function pageMeta(lang: Lang, path: string, title: string | null, description?: string): Metadata {
  return {
    ...(title ? { title } : {}),
    ...(description ? { description } : {}),
    alternates: {
      canonical: href(lang, path),
      languages: { en: href("en", path), es: href("es", path), "x-default": href("en", path) },
    },
    openGraph: { locale: lang === "es" ? "es_ES" : "en_US", siteName: site.name, type: "website", images: ["/images/sandra-portrait.jpg"] },
  };
}

export const ui = {
  en: {
    tagline: "Ecommerce & Digital Marketing Expert",
    menu: "Menu",
    bookCall: "Book a free call",
    nav: [
      { label: "Home", path: "/" },
      { label: "Services", path: "/services", children: [
        { label: "eCommerce Implementations", path: "/ecommerce-implementations" },
        { label: "Online Advertising", path: "/online-advertising" },
        { label: "Digital Strategy Consultancy", path: "/business-growth-strategy" },
      ] },
      { label: "About Me", path: "/about-me" },
      { label: "Contact", path: "/contact-us" },
      { label: "FAQ", path: "/digitalmarketingconsultant" },
      { label: "Free Discovery Call", path: "/free-discovery-call" },
    ],
    footer: { follow: "Follow", email: "Email", phone: "Phone", address: "Address", privacy: "Privacy Policy", discovery: "Free Discovery Call", about: "About me", services: "Services", role: "Digital Strategy Consultant" },
    form: { name: "Name", email: "Email", subject: "Subject", message: "Type your message here...", submit: "Submit", sending: "Sending...", sent: "Thanks for submitting!", error: "Something went wrong. Please email", defaultSubject: "Website enquiry" },
    goodFit: "Does it sound like we’d be a good fit? I’d love to hear from you. Contact me and let’s get started.",
    discoveryCall: "Free Discovery Call",
    whatsappLabel: "Chat on WhatsApp",
    calendlyFallback: ["Calendar not loading?", "Open it in Calendly"],
    notFound: ["Page not found", "Back to home"],
    credentials: [
      { value: "16+", label: "years in digital business consulting" },
      { value: "Google · Microsoft", label: "corporate background" },
      { value: "1:1", label: "personal work with every client" },
      { value: "Dubai", label: "licensed by Dubai Media City" },
    ],
  },
  es: {
    tagline: "Experta en eCommerce y Marketing Digital",
    menu: "Menú",
    bookCall: "Agenda una llamada gratis",
    nav: [
      { label: "Inicio", path: "/" },
      { label: "Servicios", path: "/services", children: [
        { label: "Implementación de eCommerce", path: "/ecommerce-implementations" },
        { label: "Publicidad Online", path: "/online-advertising" },
        { label: "Consultoría de Estrategia Digital", path: "/business-growth-strategy" },
      ] },
      { label: "Sobre mí", path: "/about-me" },
      { label: "Contacto", path: "/contact-us" },
      { label: "Preguntas frecuentes", path: "/digitalmarketingconsultant" },
      { label: "Llamada de descubrimiento gratis", path: "/free-discovery-call" },
    ],
    footer: { follow: "Sígueme", email: "Correo", phone: "Teléfono", address: "Dirección", privacy: "Política de privacidad", discovery: "Llamada de descubrimiento gratis", about: "Sobre mí", services: "Servicios", role: "Consultora de Estrategia Digital" },
    form: { name: "Nombre", email: "Correo electrónico", subject: "Asunto", message: "Escribe tu mensaje aquí...", submit: "Enviar", sending: "Enviando...", sent: "¡Gracias por tu mensaje!", error: "Algo salió mal. Escríbeme a", defaultSubject: "Consulta desde la web" },
    goodFit: "¿Crees que podemos trabajar bien juntos? Me encantará saber de ti. Contáctame y empecemos.",
    discoveryCall: "Llamada de descubrimiento gratis",
    whatsappLabel: "Escríbeme por WhatsApp",
    calendlyFallback: ["¿No carga el calendario?", "Ábrelo en Calendly"],
    notFound: ["Página no encontrada", "Volver al inicio"],
    credentials: [
      { value: "16+", label: "años en consultoría de negocios digitales" },
      { value: "Google · Microsoft", label: "trayectoria corporativa" },
      { value: "1:1", label: "trabajo personalizado con cada cliente" },
      { value: "Dubái", label: "licencia de Dubai Media City" },
    ],
  },
} as const;
