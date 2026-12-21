import ExtraService from "@/components/pages/ExtraService";
import Breadcrumbs from "@/components/Breadcrumbs";
import { pageMeta } from "@/lib/i18n";

export const metadata = pageMeta("coaching", "es");

export default function Page() {
  return (
    <>
      <Breadcrumbs page="coaching" lang="es" />
      <ExtraService service="coaching" lang="es" />
    </>
  );
}
