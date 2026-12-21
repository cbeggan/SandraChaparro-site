import Ecommerce from "@/components/pages/Ecommerce";
import Breadcrumbs from "@/components/Breadcrumbs";
import { pageMeta } from "@/lib/i18n";

export const metadata = pageMeta("ecommerce", "es");

export default function Page() {
  return (
    <>
      <Breadcrumbs page="ecommerce" lang="es" />
      <Ecommerce lang="es" />
    </>
  );
}
