import Image from "next/image";
import CalendlyEmbed from "@/components/CalendlyEmbed";
import type { Lang } from "@/lib/i18n";

export const discoveryCopy = {
  en: {
    title: "Book a Free Discovery Call",
    tag: "Here is where we will start the route of your business success!",
    body: [
      "I personally take care of your eCommerce set-up, online advertising and strategic needs so you can focus on running your business at its full potential. I am driven by technology as much as coaching and mentoring to ensure I fulfill my key mission of helping my clients achieve their successful future.",
      "During this first consultation, I will ask you about the current situation of your business and will assess your presence online to advise you on the best approach to take moving forward.",
      "Also, if you have an online business idea, I will be happy to guide you on how to kick-start your business and will give you some free actionable tips that you can implement yourself.",
      "Schedule your Discovery Call, so that we can start elevating you to where you deserve to be.",
    ],
    pick: "Pick a time below",
    schedule: "Schedule your Discovery Call",
    alt: "Working at a cafe",
  },
  es: {
    title: "Agenda tu llamada de descubrimiento gratis",
    tag: "¡Aquí empieza el camino hacia el éxito de tu negocio!",
    body: [
      "Me encargo personalmente de la puesta en marcha de tu eCommerce, tu publicidad online y tus necesidades estratégicas, para que tú puedas centrarte en sacar el máximo partido a tu negocio. Me mueve la tecnología tanto como el coaching y la mentoría, para cumplir mi misión principal: ayudar a mis clientes a construir un futuro de éxito.",
      "En esta primera consulta te preguntaré por la situación actual de tu negocio y analizaré tu presencia online para recomendarte el mejor camino a seguir.",
      "Y si tienes una idea de negocio online, con gusto te orientaré sobre cómo ponerla en marcha y te daré algunos consejos prácticos y gratuitos que puedes aplicar por tu cuenta.",
      "Agenda tu llamada de descubrimiento y empecemos a llevarte a donde mereces estar.",
    ],
    pick: "Elige un horario abajo",
    schedule: "Agenda tu llamada de descubrimiento",
    alt: "Trabajando en una cafetería",
  },
};

export default function DiscoveryCall({ lang }: { lang: Lang }) {
  const t = discoveryCopy[lang];
  return (
    <section className="py-20">
      <div className="container-x grid items-start gap-12 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <div>
          <h1 className="text-4xl md:text-5xl">{t.title}</h1>
          <p className="mt-3 text-xl font-semibold text-teal-dark">{t.tag}</p>
          <div className="mt-6 space-y-5 text-lg text-ink/85">{t.body.map((p) => <p key={p}>{p}</p>)}</div>
          <a href="#book" className="btn-primary mt-8">{t.pick}</a>
        </div>
        <div className="relative hidden aspect-[480/1100] max-h-[560px] overflow-hidden rounded-lg shadow-md md:block">
          <Image src="/images/working-cafe.jpg" alt={t.alt} fill sizes="40vw" className="object-cover" />
        </div>
      </div>
      <div id="book" className="container-x mt-16 scroll-mt-32">
        <h2 className="mb-6 text-center text-3xl">{t.schedule}</h2>
        <CalendlyEmbed lang={lang} />
      </div>
    </section>
  );
}
