import { site } from "@/lib/site";
import type { Lang } from "@/lib/i18n";

const Mail = () => <a href={`mailto:${site.email}`} className="text-teal-dark underline">{site.email}</a>;

export const privacyCopy = {
  en: {
    title: "Privacy Policy",
    p1: "We receive, collect and store any information you enter on our website or provide us in any other way. In addition, we collect the Internet protocol (IP) address used to connect your computer to the Internet; login; e-mail address; password; computer and connection information and purchase history. We may use software tools to measure and collect session information, including page response times, length of visits to certain pages, page interaction information, and methods used to browse away from the page. We also collect personally identifiable information (including name, email, password, communications); payment details (including credit card information), comments, feedback, product reviews, recommendations, and personal profile.",
    p2: "When you conduct a transaction on our website, as part of the process, we collect personal information you give us such as your name, address and email address. Your personal information will be used for the specific reasons stated above only.",
    p3: "We collect such Non-personal and Personal Information for the following purposes:",
    list: [
      "To provide and operate the Services;",
      "To provide our Users with ongoing customer assistance and technical support;",
      "To be able to contact our Visitors and Users with general or personalized service-related notices and promotional messages;",
      "To create aggregated statistical data and other aggregated and/or inferred Non-personal Information, which we or our business partners may use to provide and improve our respective services;",
      "To comply with any applicable laws and regulations.",
    ],
    p4: "Our website is hosted on Vercel. Messages sent through our contact form are delivered to us by email through Web3Forms, and appointment bookings are handled by Calendly. These providers process your data on secure servers on our behalf.",
    p5: "We may contact you to notify you regarding your account, to troubleshoot problems with your account, to resolve a dispute, to collect fees or monies owed, to poll your opinions through surveys or questionnaires, to send updates about our company, or as otherwise necessary to contact you to enforce our User Agreement, applicable national laws, and any agreement we may have with you. For these purposes we may contact you via email, telephone, text messages, and postal mail.",
    p6: "If you don’t want us to process your data anymore, please send us an email to:",
    p7: "We reserve the right to modify this privacy policy at any time, so please review it frequently. Changes and clarifications will take effect immediately upon their posting on the website. If we make material changes to this policy, we will notify you here that it has been updated, so that you are aware of what information we collect, how we use it, and under what circumstances, if any, we use and/or disclose it.",
    p8: "If you would like to: access, correct, amend or delete any personal information we have about you, you are invited to contact us at",
  },
  es: {
    title: "Política de privacidad",
    p1: "Recibimos, recopilamos y almacenamos toda la información que introduces en nuestro sitio web o que nos proporcionas de cualquier otra forma. Además, recopilamos la dirección de protocolo de Internet (IP) utilizada para conectar tu ordenador a Internet; datos de inicio de sesión; dirección de correo electrónico; contraseña; información del ordenador y de la conexión, e historial de compras. Podemos utilizar herramientas de software para medir y recopilar información de la sesión, como tiempos de respuesta de las páginas, duración de las visitas a determinadas páginas, información de interacción con las páginas y los métodos utilizados para salir de ellas. También recopilamos información de identificación personal (como nombre, correo electrónico, contraseña y comunicaciones), datos de pago (incluida la información de tarjetas de crédito), comentarios, opiniones, reseñas de productos, recomendaciones y perfil personal.",
    p2: "Cuando realizas una transacción en nuestro sitio web, como parte del proceso recopilamos la información personal que nos facilitas, como tu nombre, dirección y correo electrónico. Tu información personal se utilizará únicamente para los fines indicados anteriormente.",
    p3: "Recopilamos esta información personal y no personal para los siguientes fines:",
    list: [
      "Prestar y gestionar los Servicios;",
      "Ofrecer a nuestros Usuarios asistencia continua y soporte técnico;",
      "Poder contactar con nuestros Visitantes y Usuarios para enviarles avisos generales o personalizados relacionados con el servicio y mensajes promocionales;",
      "Elaborar datos estadísticos agregados y otra información no personal agregada o inferida, que nosotros o nuestros socios comerciales podemos utilizar para prestar y mejorar nuestros respectivos servicios;",
      "Cumplir con la legislación y normativa aplicables.",
    ],
    p4: "Nuestro sitio web está alojado en Vercel. Los mensajes enviados a través del formulario de contacto nos llegan por correo electrónico mediante Web3Forms, y las citas se gestionan con Calendly. Estos proveedores tratan tus datos en servidores seguros en nuestro nombre.",
    p5: "Podemos contactarte para informarte sobre tu cuenta, resolver problemas con ella, resolver una disputa, cobrar tarifas o importes adeudados, conocer tu opinión mediante encuestas o cuestionarios, enviarte novedades sobre nuestra empresa o cuando sea necesario para hacer cumplir nuestro Acuerdo de Usuario, la legislación nacional aplicable y cualquier acuerdo que tengamos contigo. Para ello podemos contactarte por correo electrónico, teléfono, mensajes de texto y correo postal.",
    p6: "Si no deseas que sigamos tratando tus datos, envíanos un correo electrónico a:",
    p7: "Nos reservamos el derecho a modificar esta política de privacidad en cualquier momento, por lo que te recomendamos revisarla con frecuencia. Los cambios y aclaraciones entrarán en vigor en cuanto se publiquen en el sitio web. Si realizamos cambios importantes en esta política, te lo indicaremos aquí para que sepas qué información recopilamos, cómo la utilizamos y en qué circunstancias, si las hubiera, la usamos o divulgamos.",
    p8: "Si deseas acceder, corregir, modificar o eliminar cualquier información personal que tengamos sobre ti, puedes contactarnos en",
  },
};

export default function Privacy({ lang }: { lang: Lang }) {
  const t = privacyCopy[lang];
  return (
    <section className="py-20">
      <div className="container-x max-w-3xl space-y-5 text-ink/85">
        <h1 className="text-4xl md:text-5xl">{t.title}</h1>
        <p>{t.p1}</p>
        <p>{t.p2}</p>
        <p>{t.p3}</p>
        <ul className="list-disc space-y-1 pl-6">{t.list.map((l) => <li key={l}>{l}</li>)}</ul>
        <p>{t.p4}</p>
        <p>{t.p5}</p>
        <p>{t.p6} <Mail /></p>
        <p>{t.p7}</p>
        <p>{t.p8} <Mail /></p>
      </div>
    </section>
  );
}
