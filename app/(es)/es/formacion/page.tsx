import ExtraService from "@/components/pages/ExtraService";
import Breadcrumbs from "@/components/Breadcrumbs";
import { pageMeta } from "@/lib/i18n";

export const metadata = pageMeta("training", "es");

export default function Page() {
  return (
    <>
      <Breadcrumbs page="training" lang="es" />
      <ExtraService service="training" lang="es" />
    </>
  );
}
