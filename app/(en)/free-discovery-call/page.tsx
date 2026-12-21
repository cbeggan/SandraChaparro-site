import DiscoveryCall from "@/components/pages/DiscoveryCall";
import Breadcrumbs from "@/components/Breadcrumbs";
import { pageMeta } from "@/lib/i18n";

export const metadata = pageMeta("discovery", "en");

export default function Page() {
  return (
    <>
      <Breadcrumbs page="discovery" lang="en" />
      <DiscoveryCall lang="en" />
    </>
  );
}
