import About from "@/components/pages/About";
import Breadcrumbs from "@/components/Breadcrumbs";
import { pageMeta } from "@/lib/i18n";

export const metadata = pageMeta("about", "es");

export default function Page() {
  return (
    <>
      <Breadcrumbs page="about" lang="es" />
      <About lang="es" />
    </>
  );
}
