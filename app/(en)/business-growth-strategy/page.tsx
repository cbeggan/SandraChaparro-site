import Consultancy from "@/components/pages/Consultancy";
import Breadcrumbs from "@/components/Breadcrumbs";
import { pageMeta } from "@/lib/i18n";

export const metadata = pageMeta("consultancy", "en");

export default function Page() {
  return (
    <>
      <Breadcrumbs page="consultancy" lang="en" />
      <Consultancy lang="en" />
    </>
  );
}
