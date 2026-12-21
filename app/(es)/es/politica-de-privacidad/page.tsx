import Privacy from "@/components/pages/Privacy";
import Breadcrumbs from "@/components/Breadcrumbs";
import { pageMeta } from "@/lib/i18n";

export const metadata = pageMeta("privacy", "es");

export default function Page() {
  return (
    <>
      <Breadcrumbs page="privacy" lang="es" />
      <Privacy lang="es" />
    </>
  );
}
