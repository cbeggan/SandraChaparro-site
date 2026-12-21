import OnlineAdvertising, { adsCopy } from "@/components/pages/OnlineAdvertising";
import { pageMeta } from "@/lib/i18n";

export const metadata = pageMeta("es", "/online-advertising", adsCopy.es.title);

export default function Page() {
  return <OnlineAdvertising lang="es" />;
}
