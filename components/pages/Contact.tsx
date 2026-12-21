import ContactForm from "@/components/ContactForm";
import { site } from "@/lib/site";
import type { Lang } from "@/lib/i18n";

export const contactCopy = {
  en: { title: "Contact Sandra Chaparro", meta: "Contact", or: "Or email", call: "call", wa: "message me on WhatsApp" },
  es: { title: "Contacta con Sandra Chaparro", meta: "Contacto", or: "O escríbeme a", call: "llámame al", wa: "escríbeme por WhatsApp" },
};

export default function Contact({ lang }: { lang: Lang }) {
  const t = contactCopy[lang];
  return (
    <section className="py-20">
      <div className="container-x max-w-3xl">
        <h1 className="text-4xl md:text-5xl">{t.title}</h1>
        <div className="mt-10"><ContactForm lang={lang} /></div>
        <p className="mt-10 text-sm text-ink/70">
          {t.or} <a href={`mailto:${site.email}`} className="text-teal-dark underline">{site.email}</a>, {t.call} <a href={`tel:${site.phone}`} className="text-teal-dark underline">{site.phone}</a>, {lang === "es" ? "o" : "or"} <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="text-teal-dark underline">{t.wa}</a>.
        </p>
      </div>
    </section>
  );
}
