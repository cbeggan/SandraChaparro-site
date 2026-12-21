import Services from "@/components/pages/Services";
import Breadcrumbs from "@/components/Breadcrumbs";
import { pageMeta } from "@/lib/i18n";

export const metadata = pageMeta("services", "es");

export default function Page() {
  return (
    <>
      <Breadcrumbs page="services" lang="es" />
      <Services lang="es" />
    </>
  );
}
