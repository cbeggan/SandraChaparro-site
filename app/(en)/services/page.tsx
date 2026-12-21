import Services from "@/components/pages/Services";
import Breadcrumbs from "@/components/Breadcrumbs";
import { pageMeta } from "@/lib/i18n";

export const metadata = pageMeta("services", "en");

export default function Page() {
  return (
    <>
      <Breadcrumbs page="services" lang="en" />
      <Services lang="en" />
    </>
  );
}
