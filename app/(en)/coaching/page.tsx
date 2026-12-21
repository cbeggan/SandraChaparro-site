import ExtraService from "@/components/pages/ExtraService";
import Breadcrumbs from "@/components/Breadcrumbs";
import { pageMeta } from "@/lib/i18n";

export const metadata = pageMeta("coaching", "en");

export default function Page() {
  return (
    <>
      <Breadcrumbs page="coaching" lang="en" />
      <ExtraService service="coaching" lang="en" />
    </>
  );
}
