import Image from "next/image";
import Link from "next/link";
import { href, type Lang } from "@/lib/i18n";

const items = [
  { path: "/ecommerce-implementations", image: "/images/services-online-shopping.jpg" },
  { path: "/online-advertising", image: "/images/services-advertising.jpg" },
  { path: "/business-growth-strategy", image: "/images/services-strategy.jpg" },
];

export const servicesCopy = {
  en: {
    title: "Ecommerce & Digital Marketing Services",
    more: "Find Out More",
    items: [
      { title: "Ecommerce Implementation", tag: "Results You’ll Love", text: "Boost your brand identity and don’t let potential customers pass you by with my outstanding ecommerce implementation service. We will work together to merge our creative visions and to come up with the right value proposition for your products.", alt: "Online shopping" },
      { title: "Online Advertising", tag: "Let Me Handle Everything", text: "My approach to online advertising, built on audience segmentation and customer behavior, will give your business that sales boost it needs. Whether I am asked to start from scratch or act as advisor of your growth plan — we’ll work together to achieve the best possible results.", alt: "Advertising analytics dashboard" },
      { title: "Business Growth Strategy", tag: "Together We Will Do It Right", text: "With my strategy service, I will take the time to understand your brand and find the most effective way to convey that to your audience. From strategy to implementation, I’ve got the answer.", alt: "Strategy planning on a whiteboard" },
    ],
  },
  es: {
    title: "Servicios de eCommerce y Marketing Digital",
    more: "Más información",
    items: [
      { title: "Implementación de eCommerce", tag: "Resultados que te encantarán", text: "Refuerza la identidad de tu marca y no dejes escapar a clientes potenciales con mi servicio de implementación de eCommerce. Trabajaremos juntos para unir nuestras visiones creativas y definir la propuesta de valor adecuada para tus productos.", alt: "Compras online" },
      { title: "Publicidad Online", tag: "Yo me encargo de todo", text: "Mi enfoque de la publicidad online, basado en la segmentación de audiencias y el comportamiento del cliente, dará a tu negocio el impulso de ventas que necesita. Tanto si empezamos desde cero como si actúo como asesora de tu plan de crecimiento, trabajaremos juntos para lograr los mejores resultados posibles.", alt: "Panel de analítica publicitaria" },
      { title: "Estrategia de Crecimiento", tag: "Juntos lo haremos bien", text: "Con mi servicio de estrategia, me tomaré el tiempo de entender tu marca y encontrar la forma más eficaz de transmitirla a tu audiencia. De la estrategia a la implementación, tengo la respuesta.", alt: "Planificación estratégica en una pizarra" },
    ],
  },
};

export default function Services({ lang }: { lang: Lang }) {
  const t = servicesCopy[lang];
  return (
    <section className="py-20">
      <div className="container-x">
        <h1 className="text-center text-4xl md:text-5xl">{t.title}</h1>
        <div className="mt-14 space-y-16">
          {items.map((s, i) => {
            const c = t.items[i];
            return (
              <div key={s.path} className={`grid items-center gap-10 md:grid-cols-2 ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg shadow-md">
                  <Image src={s.image} alt={c.alt} fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
                </div>
                <div>
                  <h2 className="text-3xl">{c.title}</h2>
                  <p className="mt-2 font-semibold text-teal-dark">{c.tag}</p>
                  <p className="mt-4 text-ink/85">{c.text}</p>
                  <Link href={href(lang, s.path)} className="btn-primary mt-6">{t.more}</Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
