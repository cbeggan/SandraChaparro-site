import Privacy, { privacyCopy } from "@/components/pages/Privacy";
import { pageMeta } from "@/lib/i18n";

export const metadata = pageMeta("en", "/privacypolicy", privacyCopy.en.title);

export default function Page() {
  return <Privacy lang="en" />;
}
