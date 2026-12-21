import Image from "next/image";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import SocialLinks from "@/components/SocialLinks";
import TrackLink from "@/components/TrackLink";
import Credentials from "@/components/Credentials";
import { site } from "@/lib/site";
import { href, type Lang } from "@/lib/i18n";
import { targetYear } from "@/lib/years";

// The UAE dirham is pegged to the US dollar.
const AED_PER_USD = 3.6725;

const services = [
  { usd: 899, path: "/ecommerce-implementations", image: "/images/service-ecommerce.jpg" },
  { usd: 399, path: "/online-advertising", image: "/images/service-online-ads.jpg" },
  { usd: 399, path: "/business-growth-strategy", image: "/images/service-consultancy.jpg" },
  { usd: 99, path: "/free-discovery-call", image: "/images/service-coaching.jpg" },
  { usd: 499, path: "/free-discovery-call", image: "/images/service-training.jpg" },
  { usd: 499, path: "/free-discovery-call", image: "/images/service-neuromarketing.jpg" },
];

const copy = {
  en: {
    eyebrow: "Ex-Google & Microsoft · eCommerce & Digital Marketing",
    h1: "Are you struggling to sell your products online?",
    sub: "I will help you to stand out from your competitors, grow your business and get the return on investment you deserve!",
    cta: "Book a Free Consultation",
    whatsapp: "WhatsApp me",
    heroAlt: "Female business owner using a laptop",
    takeOff: "Your online store needs to take off in",
    intro: [
      "You need 2 things for your online business: first, an impactful and beautiful online store with SEO optimization, and second, a strong sales strategy to get the orders you need to expand and grow your business.",
      "Market your business with ads on the right Social Media networks and let your customers find you easily on Google and other search engines without draining your wallet.",
      "Get the right digital strategy and implementation plan for your business, or learn how to do it yourself with personalized 1:1 coaching sessions or customized training for you and your team.",
    ],
    myServices: "My Services",
    from: "From:",
    learnMore: "Learn More",
    services: [
      { title: "ECOMMERCE", sub: "Implementation and Management", text: "Get the professional online store that you always wanted to showcase your products, SEO optimized!", alt: "Sandra Chaparro ecommerce implementation" },
      { title: "ONLINE ADS", sub: "In Social Media and Google", text: "Stop wasting money on ads that are not selling and get the return on investment you deserve!", alt: "Phone and tablet showing Instagram" },
      { title: "CONSULTANCY", sub: "Strategy, Planning and Implementation", text: "Personalized consultancy to develop and implement a powerful online and offline sales strategy.", alt: "Business consultancy meeting" },
      { title: "COACHING", sub: "Learn to think as a big business", text: "1:1 Business Coaching sessions to evaluate your business ideas, create a business plan and implement growth strategies.", alt: "Online coaching discussion" },
      { title: "TRAINING", sub: "Digital Marketing Tools Training", text: "Tailored training sessions for you or your team on practical aspects of digital marketing, platforms and solutions.", alt: "Virtual team meeting" },
      { title: "NEUROMARKETING", sub: "Consultancy and Implementation", text: "Use neuromarketing techniques to improve the impact of your advertising and the connection with your brand.", alt: "Woman at a nature store" },
    ],
    meH2: "I am Sandra Chaparro",
    me: [
      "I spent 16 years in the corporate world, working for organizations such as Google and Microsoft. Now I am helping entrepreneurs and small and medium businesses to transform their businesses and bring them to the online world.",
      "I am passionate about what I do, and if you want to improve the profitability of your business, position your brand, have a long-term plan and learn to think as a well established company, it is time to talk with me.",
    ],
    findOut: "Find Out More",
    connectH2: "Let's Connect!",
    connect: "Get in touch to learn more about how I can drive your online business forward. With a complete set of services, I know how to help you and your business grow and flourish. All you’ve got to do is get in touch with me, through social media or by sending me a quick message here!",
  },
  es: {
    eyebrow: "Ex-Google y Microsoft · eCommerce y Marketing Digital",
    h1: "¿Te cuesta vender tus productos online?",
    sub: "Te ayudo a destacar frente a tu competencia, hacer crecer tu negocio y obtener el retorno de inversión que mereces.",
    cta: "Agenda una consulta gratis",
    whatsapp: "Escríbeme por WhatsApp",
    heroAlt: "Emprendedora usando un portátil en su tienda",
    takeOff: "Tu tienda online tiene que despegar en",
    intro: [
      "Tu negocio online necesita dos cosas: primero, una tienda online atractiva y de impacto, optimizada para SEO; y segundo, una estrategia de ventas sólida que te traiga los pedidos que necesitas para expandirte y crecer.",
      "Promociona tu negocio con anuncios en las redes sociales adecuadas y haz que tus clientes te encuentren fácilmente en Google y otros buscadores, sin vaciar tu bolsillo.",
      "Consigue la estrategia digital y el plan de implementación adecuados para tu negocio, o aprende a hacerlo por tu cuenta con sesiones de coaching 1:1 o formación a medida para ti y tu equipo.",
    ],
    myServices: "Mis servicios",
    from: "Desde:",
    learnMore: "Más información",
    services: [
      { title: "ECOMMERCE", sub: "Implementación y gestión", text: "Consigue la tienda online profesional que siempre quisiste para mostrar tus productos, ¡optimizada para SEO!", alt: "Implementación de eCommerce de Sandra Chaparro" },
      { title: "PUBLICIDAD ONLINE", sub: "En redes sociales y Google", text: "Deja de gastar dinero en anuncios que no venden y obtén el retorno de inversión que mereces.", alt: "Teléfono y tableta mostrando Instagram" },
      { title: "CONSULTORÍA", sub: "Estrategia, planificación e implementación", text: "Consultoría personalizada para desarrollar e implementar una estrategia de ventas online y offline potente.", alt: "Reunión de consultoría de negocio" },
      { title: "COACHING", sub: "Aprende a pensar como una gran empresa", text: "Sesiones de coaching empresarial 1:1 para evaluar tus ideas de negocio, crear un plan de negocio e implementar estrategias de crecimiento.", alt: "Sesión de coaching online" },
      { title: "FORMACIÓN", sub: "Formación en herramientas de marketing digital", text: "Sesiones de formación a medida para ti o tu equipo sobre aspectos prácticos del marketing digital, plataformas y soluciones.", alt: "Reunión de equipo virtual" },
      { title: "NEUROMARKETING", sub: "Consultoría e implementación", text: "Usa técnicas de neuromarketing para aumentar el impacto de tu publicidad y la conexión con tu marca.", alt: "Mujer en una tienda de productos naturales" },
    ],
    meH2: "Soy Sandra Chaparro",
    me: [
      "Pasé 16 años en el mundo corporativo, trabajando para organizaciones como Google y Microsoft. Hoy ayudo a emprendedores y a pequeñas y medianas empresas a transformar sus negocios y llevarlos al mundo online.",
      "Me apasiona lo que hago. Si quieres mejorar la rentabilidad de tu negocio, posicionar tu marca, tener un plan a largo plazo y aprender a pensar como una empresa consolidada, es momento de hablar conmigo.",
    ],
    findOut: "Conóceme",
    connectH2: "¡Conectemos!",
    connect: "Ponte en contacto para saber cómo puedo impulsar tu negocio online. Con un conjunto completo de servicios, sé cómo ayudarte a ti y a tu negocio a crecer y prosperar. Solo tienes que escribirme por redes sociales o enviarme un mensaje rápido aquí.",
  },
};

export default function Home({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const h = (p: string) => href(lang, p);
  return (
    <>
      <section className="relative isolate overflow-hidden">
        <Image src="/images/hero-business-owner.jpg" alt={t.heroAlt} fill priority sizes="100vw" className="-z-10 object-cover" />
        <div className="absolute inset-0 -z-10 bg-navy/80 md:bg-transparent md:bg-gradient-to-r md:from-navy/95 md:via-navy/80 md:to-navy/20" />
        <div className="container-x py-24 text-white text-shadow-hero md:py-36">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#9fe0ec]">{t.eyebrow}</p>
          <h1 className="mt-4 max-w-2xl text-4xl font-semibold leading-tight text-white md:text-6xl">{t.h1}</h1>
          <p className="mt-6 max-w-xl text-lg md:text-xl">{t.sub}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <TrackLink href={h("/free-discovery-call")} event="Book call click" where="hero" className="btn-primary">{t.cta}</TrackLink>
            <TrackLink href={site.whatsapp} event="WhatsApp click" where="hero" className="btn-outline">{t.whatsapp}</TrackLink>
          </div>
        </div>
      </section>

      <Credentials lang={lang} />

      <section className="bg-mist py-20">
        <div className="container-x text-center">
          <h2 className="text-3xl md:text-4xl">{t.takeOff} {targetYear()}</h2>
          <div className="mx-auto mt-8 max-w-3xl space-y-5 text-lg text-ink/85">
            {t.intro.map((p) => <p key={p}>{p}</p>)}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-x">
          <h2 className="text-center text-3xl md:text-4xl">{t.myServices}</h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => {
              const c = t.services[i];
              return (
                <article key={c.title} className="flex flex-col overflow-hidden rounded-lg bg-white shadow-md ring-1 ring-mist">
                  <div className="relative aspect-[306/226]">
                    <Image src={s.image} alt={c.alt} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover" />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-xl tracking-wide">{c.title}</h3>
                    <p className="text-sm font-semibold text-teal-dark">{c.sub}</p>
                    <p className="mt-3 flex-1 text-sm text-ink/80">{c.text}</p>
                    <p className="mt-4 text-sm text-ink/60">{t.from}</p>
                    <p className="text-2xl font-semibold text-navy">US${s.usd.toLocaleString("en-US")}</p>
                    <p className="text-sm text-ink/60">AED {Math.round(s.usd * AED_PER_USD).toLocaleString("en-US")}</p>
                    <Link href={h(s.path)} className="btn-primary mt-5 self-start">{t.learnMore}</Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-mist py-20">
        <div className="container-x grid items-center gap-10 md:grid-cols-[300px_1fr] lg:grid-cols-[380px_1fr] lg:gap-16">
          <div className="relative aspect-square w-full max-w-md overflow-hidden rounded-md shadow-lg md:max-w-none">
            <Image src="/images/sandra-portrait.jpg" alt="Sandra Chaparro" fill sizes="(min-width:768px) 380px, 100vw" className="object-cover" />
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl">{t.meH2}</h2>
            {t.me.map((p, i) => <p key={p} className={`${i ? "mt-4" : "mt-5"} text-lg text-ink/85`}>{p}</p>)}
            <Link href={h("/about-me")} className="btn-navy mt-8">{t.findOut}</Link>
          </div>
        </div>
      </section>

      <section id="connect" className="bg-navy py-20 text-white">
        <div className="container-x grid gap-12 md:grid-cols-2">
          <div>
            <h2 className="text-3xl text-white md:text-4xl">{t.connectH2}</h2>
            <p className="mt-5 text-white/85">{t.connect}</p>
            <SocialLinks className="mt-8 text-white" size={32} />
          </div>
          <ContactForm lang={lang} dark />
        </div>
      </section>
    </>
  );
}
