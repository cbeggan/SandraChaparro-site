import Contact from "@/components/pages/Contact";
import Breadcrumbs from "@/components/Breadcrumbs";
import { pageMeta } from "@/lib/i18n";

export const metadata = pageMeta("contact", "en");

export default function Page() {
  return (
    <>
      <Breadcrumbs page="contact" lang="en" />
      <Contact lang="en" />
    </>
  );
}
