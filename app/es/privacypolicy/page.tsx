import Privacy, { privacyCopy } from "@/components/pages/Privacy";
import { pageMeta } from "@/lib/i18n";

export const metadata = pageMeta("es", "/privacypolicy", privacyCopy.es.title);

export default function Page() {
  return <Privacy lang="es" />;
}
