import type { Metadata } from "next";
import { site } from "./site";

export type Lang = "en" | "es";
export const LANGS: Lang[] = ["en", "es"];

import { pages, pageForPath, pageKeys, type PageKey } from "./pages";

// Takes a page's English path (the original Wix URL) and returns its URL in `lang`.
export function href(lang: Lang, enPath: string) {
  if (lang === "en") return enPath;
  const key = pageKeys.find((k) => pages[k].en.path === enPath);
  return key ? pages[key].es.path : enPath === "/" ? "/es" : `/es${enPath}`;
}

// Returns the English path for any page URL, so the switcher can jump between languages.
export function stripLang(pathname: string) {
  const found = pageForPath(pathname);
  return found ? pages[found.key].en.path : "/";
}

export const PAGES = pageKeys.map((k) => pages[k].en.path);

export function pageMeta(key: PageKey, lang: Lang): Metadata {
  const p = pages[key][lang];
  const url = (l: Lang) => pages[key][l].path;
  const og = `/og?page=${key}&lang=${lang}&v=2`;
  return {
    title: key === "home" || key === "about" || key === "contact" ? { absolute: p.title } : p.title,
    description: p.description,
    alternates: { canonical: url(lang), languages: { en: url("en"), es: url("es"), "x-default": url("en") } },
    openGraph: {
      title: p.title, description: p.description, url: url(lang), siteName: site.name, type: "website",
      locale: lang === "es" ? "es_ES" : "en_US", alternateLocale: lang === "es" ? "en_US" : "es_ES",
      images: [{ url: og, width: 1200, height: 630, alt: p.title }],
    },
    twitter: { card: "summary_large_image", title: p.title, description: p.description, images: [og] },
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
        { label: "Business Coaching", path: "/coaching" },
        { label: "Digital Marketing Training", path: "/training" },
        { label: "Neuromarketing", path: "/neuromarketing" },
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
        { label: "Coaching empresarial", path: "/coaching" },
        { label: "Formación en marketing digital", path: "/training" },
        { label: "Neuromarketing", path: "/neuromarketing" },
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
