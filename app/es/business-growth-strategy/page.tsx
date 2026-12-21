import Consultancy, { consultancyCopy } from "@/components/pages/Consultancy";
import { pageMeta } from "@/lib/i18n";

export const metadata = pageMeta("es", "/business-growth-strategy", consultancyCopy.es.title);

export default function Page() {
  return <Consultancy lang="es" />;
}
