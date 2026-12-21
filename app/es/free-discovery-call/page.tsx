import DiscoveryCall, { discoveryCopy } from "@/components/pages/DiscoveryCall";
import { pageMeta } from "@/lib/i18n";

export const metadata = pageMeta("es", "/free-discovery-call", discoveryCopy.es.title);

export default function Page() {
  return <DiscoveryCall lang="es" />;
}
