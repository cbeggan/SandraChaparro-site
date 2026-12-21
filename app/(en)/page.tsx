import Home from "@/components/pages/Home";
import Breadcrumbs from "@/components/Breadcrumbs";
import { pageMeta } from "@/lib/i18n";

export const metadata = pageMeta("home", "en");

export default function Page() {
  return (
    <>
      <Breadcrumbs page="home" lang="en" />
      <Home lang="en" />
    </>
  );
}
