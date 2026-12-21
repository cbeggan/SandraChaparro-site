import Ecommerce, { ecommerceCopy } from "@/components/pages/Ecommerce";
import { pageMeta } from "@/lib/i18n";

export const metadata = pageMeta("es", "/ecommerce-implementations", ecommerceCopy.es.title);

export default function Page() {
  return <Ecommerce lang="es" />;
}
