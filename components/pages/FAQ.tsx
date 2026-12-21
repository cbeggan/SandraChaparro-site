import JsonLd from "@/components/JsonLd";
import type { Lang } from "@/lib/i18n";

export const faqCopy = {
  en: {
    title: "Frequently Asked Questions", meta: "FAQ", tag: "General Info",
    faqs: [
      { q: "What is the Sandra Chaparro - Digital Strategy Consultant client onboarding process?", a: ["The first step starts with our Discovery Call, where we can both decide if we are a good fit to work together.", "During this call, I will get a general overview of the situation of your business and I will create a proposal for you, including my recommended approach and investment.", "Once we decide to work together we will have weekly synchronization meetings to review the progress and take corrective actions if needed."] },
      { q: "What other services does Sandra Chaparro - Digital Strategy Consultant provide?", a: ["I provide digital marketing, business strategy and sales techniques coaching on a 1:1 basis.", "If you need training for your marketing or sales team, I can create training classes 100% customized to your business needs."] },
      { q: "Do you only work with entrepreneurs and small businesses or can you help older, more established businesses as well?", a: ["With my solid experience of over 16 years in the corporate world, I can offer my services to more mature businesses and help them navigate through the challenge of change and digital transformation. For further information, please get in touch and I will be happy to work with you."] },
    ],
  },
  es: {
    title: "Preguntas frecuentes", meta: "Preguntas frecuentes", tag: "Información general",
    faqs: [
      { q: "¿Cómo es el proceso para empezar a trabajar con Sandra Chaparro?", a: ["El primer paso es nuestra llamada de descubrimiento, en la que ambos decidimos si encajamos para trabajar juntos.", "Durante esta llamada obtendré una visión general de la situación de tu negocio y prepararé una propuesta para ti, con el enfoque que te recomiendo y la inversión necesaria.", "Una vez que decidamos trabajar juntos, tendremos reuniones semanales de seguimiento para revisar el progreso y hacer ajustes cuando sea necesario."] },
      { q: "¿Qué otros servicios ofrece Sandra Chaparro?", a: ["Ofrezco coaching 1:1 en marketing digital, estrategia de negocio y técnicas de venta.", "Si necesitas formación para tu equipo de marketing o de ventas, puedo crear clases 100% adaptadas a las necesidades de tu negocio."] },
      { q: "¿Trabajas solo con emprendedores y pequeñas empresas, o también puedes ayudar a empresas más consolidadas?", a: ["Con más de 16 años de experiencia en el mundo corporativo, también ofrezco mis servicios a empresas más maduras y las ayudo a afrontar el reto del cambio y la transformación digital. Para más información, ponte en contacto conmigo y estaré encantada de trabajar contigo."] },
    ],
  },
};

export default function FAQ({ lang }: { lang: Lang }) {
  const t = faqCopy[lang];
  return (
    <section className="py-20">
      <div className="container-x max-w-3xl">
        <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", inLanguage: lang, mainEntity: t.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a.join(" ") } })) }} />
        <h1 className="text-4xl md:text-5xl">{t.title}</h1>
        <p className="mt-2 font-semibold text-teal-dark">{t.tag}</p>
        <div className="mt-10 divide-y divide-mist border-y border-mist">
          {t.faqs.map((f, i) => (
            <details key={f.q} className="group py-5" open={i === 0}>
              <summary className="cursor-pointer list-none font-display text-xl text-navy marker:hidden">
                <span className="mr-2 inline-block text-teal-dark transition group-open:rotate-45">+</span>{f.q}
              </summary>
              <div className="mt-4 space-y-3 pl-6 text-ink/85">{f.a.map((p) => <p key={p}>{p}</p>)}</div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
