import FAQ from "@/components/pages/FAQ";
import Breadcrumbs from "@/components/Breadcrumbs";
import { pageMeta } from "@/lib/i18n";

export const metadata = pageMeta("faq", "en");

export default function Page() {
  return (
    <>
      <Breadcrumbs page="faq" lang="en" />
      <FAQ lang="en" />
    </>
  );
}
