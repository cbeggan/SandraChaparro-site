import Home from "@/components/pages/Home";
import Breadcrumbs from "@/components/Breadcrumbs";
import { pageMeta } from "@/lib/i18n";

export const metadata = pageMeta("home", "es");

export default function Page() {
  return (
    <>
      <Breadcrumbs page="home" lang="es" />
      <Home lang="es" />
    </>
  );
}
