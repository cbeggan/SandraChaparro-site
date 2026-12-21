import Services, { servicesCopy } from "@/components/pages/Services";
import { pageMeta } from "@/lib/i18n";

export const metadata = pageMeta("en", "/services", servicesCopy.en.title);

export default function Page() {
  return <Services lang="en" />;
}
