import Home from "@/components/pages/Home";
import { pageMeta } from "@/lib/i18n";

export const metadata = { ...pageMeta("es", "/", null, "Experta en eCommerce y Marketing Digital en Dubái. Implementación de tiendas online, publicidad en redes sociales y Google, consultoría de estrategia digital, coaching y formación."), title: { absolute: "Sandra Chaparro | Tiendas online y publicidad digital" } };

export default function Page() {
  return <Home lang="es" />;
}
