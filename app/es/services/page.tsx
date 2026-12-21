import Services, { servicesCopy } from "@/components/pages/Services";
import { pageMeta } from "@/lib/i18n";

export const metadata = pageMeta("es", "/services", servicesCopy.es.title);

export default function Page() {
  return <Services lang="es" />;
}
