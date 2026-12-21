import Image from "next/image";
import { site } from "@/lib/site";
import type { Lang } from "@/lib/i18n";

export const aboutCopy = {
  en: {
    title: "About Me",
    h1: "About Sandra Chaparro",
    tag: "I Deliver Growth",
    alt: "Sandra Chaparro - Marketing Consultant Dubai",
    more: "Learn more about me",
    body: [
      "I work as a licensed freelancer by Dubai Media City offering my services as eCommerce and Digital Marketing Expert.",
      "During my 16-year corporate career as Digital Business Consultant I worked with all-sized brands to help them find their one-of-a-kind digital solution that works for them.",
      "I decided to start my own consulting business out of a strong desire to provide small and medium businesses with the affordable but quality eCommerce and Digital Marketing Services they need to stay ahead and grow their business, and I won’t rest until we achieve those results.",
      "I dedicate time and work closely with each of my clients to assess, plan, strategize and more importantly, to implement the digital solutions and tools suitable for each of them to produce unparalleled results on sales and business growth.",
    ],
  },
  es: {
    title: "Sobre mí",
    h1: "Sobre Sandra Chaparro",
    tag: "Hago crecer negocios",
    alt: "Sandra Chaparro - Consultora de marketing en Dubái",
    more: "Conoce más sobre mí",
    body: [
      "Trabajo como profesional independiente con licencia de Dubai Media City, ofreciendo mis servicios como experta en eCommerce y Marketing Digital.",
      "Durante mis 16 años de carrera corporativa como Consultora de Negocio Digital trabajé con marcas de todos los tamaños, ayudándolas a encontrar la solución digital única que funciona para ellas.",
      "Decidí crear mi propia consultora por un fuerte deseo de ofrecer a las pequeñas y medianas empresas servicios de eCommerce y Marketing Digital asequibles y de calidad, que les permitan mantenerse por delante y hacer crecer su negocio. Y no descanso hasta conseguir esos resultados.",
      "Dedico tiempo y trabajo de cerca con cada uno de mis clientes para analizar, planificar, definir la estrategia y, sobre todo, implementar las soluciones y herramientas digitales adecuadas para cada uno, con resultados excepcionales en ventas y crecimiento.",
    ],
  },
};

export default function About({ lang }: { lang: Lang }) {
  const t = aboutCopy[lang];
  return (
    <section className="py-20">
      <div className="container-x grid items-start gap-12 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <div className="relative mx-auto aspect-[9/16] w-full max-w-sm overflow-hidden rounded-lg shadow-lg">
          <Image src="/images/sandra-about.jpg" alt={t.alt} fill priority sizes="(min-width:768px) 40vw, 100vw" className="object-cover" style={{ objectPosition: "41% 57%" }} />
        </div>
        <div>
          <h1 className="text-4xl md:text-5xl">{t.h1}</h1>
          <p className="mt-2 text-xl font-semibold text-teal-dark">{t.tag}</p>
          <div className="mt-6 space-y-5 text-lg text-ink/85">{t.body.map((p) => <p key={p}>{p}</p>)}</div>
          <a href={site.linkedinProfile} target="_blank" rel="noopener noreferrer" className="btn-navy mt-8">{t.more}</a>
        </div>
      </div>
    </section>
  );
}
