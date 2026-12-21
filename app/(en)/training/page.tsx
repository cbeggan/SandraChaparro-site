import ExtraService from "@/components/pages/ExtraService";
import Breadcrumbs from "@/components/Breadcrumbs";
import { pageMeta } from "@/lib/i18n";

export const metadata = pageMeta("training", "en");

export default function Page() {
  return (
    <>
      <Breadcrumbs page="training" lang="en" />
      <ExtraService service="training" lang="en" />
    </>
  );
}
