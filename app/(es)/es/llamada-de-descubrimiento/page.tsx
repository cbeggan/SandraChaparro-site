import DiscoveryCall from "@/components/pages/DiscoveryCall";
import Breadcrumbs from "@/components/Breadcrumbs";
import { pageMeta } from "@/lib/i18n";

export const metadata = pageMeta("discovery", "es");

export default function Page() {
  return (
    <>
      <Breadcrumbs page="discovery" lang="es" />
      <DiscoveryCall lang="es" />
    </>
  );
}
