import ExtraService from "@/components/pages/ExtraService";
import Breadcrumbs from "@/components/Breadcrumbs";
import { pageMeta } from "@/lib/i18n";

export const metadata = pageMeta("neuromarketing", "es");

export default function Page() {
  return (
    <>
      <Breadcrumbs page="neuromarketing" lang="es" />
      <ExtraService service="neuromarketing" lang="es" />
    </>
  );
}
