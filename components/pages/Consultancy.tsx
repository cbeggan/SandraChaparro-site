import Image from "next/image";
import Link from "next/link";
import GoodFitCTA from "@/components/GoodFitCTA";
import ServiceSchema from "@/components/ServiceSchema";
import { prices } from "@/lib/pricing";
import { href, ui, type Lang } from "@/lib/i18n";

export const consultancyCopy = {
  en: {
    title: "Digital Strategy Consultancy",
    tag: "We Do It Right",
    alt: "Business consultant",
    body: [
      "From strategy to implementation, I’ve got the answer. I will take the time to understand your goals and to translate that into actionable steps.",
      "You can decide to do it yourself, and I will coach you and guide you through the process.",
      "If this sounds like a good fit, contact me to start working together!",
    ],
  },
  es: {
    title: "Consultoría de Estrategia Digital",
    tag: "Lo hacemos bien",
    alt: "Consultora de negocios",
    body: [
      "De la estrategia a la implementación, tengo la respuesta. Me tomaré el tiempo de entender tus objetivos y convertirlos en pasos concretos.",
      "Si prefieres hacerlo tú, te acompaño con coaching y te guío durante todo el proceso.",
      "Si te parece que encajamos, ¡contáctame y empecemos a trabajar juntos!",
    ],
  },
};

export default function Consultancy({ lang }: { lang: Lang }) {
  const t = consultancyCopy[lang];
  return (
    <>
      <ServiceSchema page="consultancy" lang={lang} price={prices.consultancy} />
      <section className="py-20">
        <div className="container-x grid items-center gap-12 md:grid-cols-2">
          <div className="relative aspect-[3/2] overflow-hidden rounded-lg shadow-md">
            <Image src="/images/business-consultant.jpg" alt={t.alt} fill priority sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
          </div>
          <div>
            <h1 className="text-4xl md:text-5xl">{t.title}</h1>
            <p className="mt-2 text-lg font-semibold text-teal-dark">{t.tag}</p>
            {t.body.map((p, i) => <p key={p} className={`${i ? "mt-4" : "mt-5"} text-ink/85`}>{p}</p>)}
            <Link href={href(lang, "/free-discovery-call")} className="btn-primary mt-8">{ui[lang].discoveryCall}</Link>
          </div>
        </div>
      </section>
      <GoodFitCTA lang={lang} />
    </>
  );
}
