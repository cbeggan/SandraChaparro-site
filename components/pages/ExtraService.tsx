import Image from "next/image";
import Link from "next/link";
import GoodFitCTA from "@/components/GoodFitCTA";
import PriceTag from "@/components/PriceTag";
import ServiceSchema from "@/components/ServiceSchema";
import { href, ui, type Lang } from "@/lib/i18n";
import { prices } from "@/lib/pricing";

// Coaching, Training and Neuromarketing: same wording as the home-page cards.
const data = {
  coaching: {
    image: "/images/service-coaching.jpg",
    en: { h1: "1:1 Business Coaching", tag: "Learn to think as a big business", text: "1:1 Business Coaching sessions to evaluate your business ideas, create a business plan and implement growth strategies.", alt: "Online coaching discussion" },
    es: { h1: "Coaching empresarial 1:1", tag: "Aprende a pensar como una gran empresa", text: "Sesiones de coaching empresarial 1:1 para evaluar tus ideas de negocio, crear un plan de negocio e implementar estrategias de crecimiento.", alt: "Sesión de coaching online" },
  },
  training: {
    image: "/images/service-training.jpg",
    en: { h1: "Digital Marketing Training", tag: "Digital Marketing Tools Training", text: "Tailored training sessions for you or your team on practical aspects of digital marketing, platforms and solutions. If you need training for your marketing or sales team, I can create training classes 100% customized to your business needs.", alt: "Virtual team meeting" },
    es: { h1: "Formación en Marketing Digital", tag: "Formación en herramientas de marketing digital", text: "Sesiones de formación a medida para ti o tu equipo sobre aspectos prácticos del marketing digital, plataformas y soluciones. Si necesitas formación para tu equipo de marketing o de ventas, puedo crear clases 100% adaptadas a las necesidades de tu negocio.", alt: "Reunión de equipo virtual" },
  },
  neuromarketing: {
    image: "/images/service-neuromarketing.jpg",
    en: { h1: "Neuromarketing Consultancy", tag: "Consultancy and Implementation", text: "Use neuromarketing techniques to improve the impact of your advertising and the connection with your brand.", alt: "Woman at a nature store" },
    es: { h1: "Consultoría de Neuromarketing", tag: "Consultoría e implementación", text: "Usa técnicas de neuromarketing para aumentar el impacto de tu publicidad y la conexión con tu marca.", alt: "Mujer en una tienda de productos naturales" },
  },
};

export default function ExtraService({ service, lang }: { service: keyof typeof data; lang: Lang }) {
  const d = data[service];
  const t = d[lang];
  return (
    <>
      <ServiceSchema page={service} lang={lang} price={prices[service]} />
      <section className="py-20">
        <div className="container-x grid items-center gap-12 md:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg shadow-md">
            <Image src={d.image} alt={t.alt} fill priority sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
          </div>
          <div>
            <h1 className="text-4xl md:text-5xl">{t.h1}</h1>
            <p className="mt-2 text-lg font-semibold text-teal-dark">{t.tag}</p>
            <p className="mt-5 text-lg text-ink/85">{t.text}</p>
            <p className="mt-6 text-sm text-ink/60">{lang === "es" ? "Desde:" : "From:"}</p>
            <PriceTag price={prices[service]} lang={lang} />
            <Link href={href(lang, "/free-discovery-call")} className="btn-primary mt-8">{ui[lang].discoveryCall}</Link>
          </div>
        </div>
      </section>
      <GoodFitCTA lang={lang} />
    </>
  );
}
