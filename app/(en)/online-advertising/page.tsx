import OnlineAdvertising from "@/components/pages/OnlineAdvertising";
import Breadcrumbs from "@/components/Breadcrumbs";
import { pageMeta } from "@/lib/i18n";

export const metadata = pageMeta("ads", "en");

export default function Page() {
  return (
    <>
      <Breadcrumbs page="ads" lang="en" />
      <OnlineAdvertising lang="en" />
    </>
  );
}
