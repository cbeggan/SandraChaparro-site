import Contact from "@/components/pages/Contact";
import Breadcrumbs from "@/components/Breadcrumbs";
import { pageMeta } from "@/lib/i18n";

export const metadata = pageMeta("contact", "es");

export default function Page() {
  return (
    <>
      <Breadcrumbs page="contact" lang="es" />
      <Contact lang="es" />
    </>
  );
}
