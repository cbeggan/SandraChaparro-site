import Privacy from "@/components/pages/Privacy";
import Breadcrumbs from "@/components/Breadcrumbs";
import { pageMeta } from "@/lib/i18n";

export const metadata = pageMeta("privacy", "en");

export default function Page() {
  return (
    <>
      <Breadcrumbs page="privacy" lang="en" />
      <Privacy lang="en" />
    </>
  );
}
