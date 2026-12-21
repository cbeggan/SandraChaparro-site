import ExtraService from "@/components/pages/ExtraService";
import Breadcrumbs from "@/components/Breadcrumbs";
import { pageMeta } from "@/lib/i18n";

export const metadata = pageMeta("neuromarketing", "en");

export default function Page() {
  return (
    <>
      <Breadcrumbs page="neuromarketing" lang="en" />
      <ExtraService service="neuromarketing" lang="en" />
    </>
  );
}
