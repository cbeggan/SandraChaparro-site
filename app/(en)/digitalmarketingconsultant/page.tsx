import FAQ, { faqCopy } from "@/components/pages/FAQ";
import { pageMeta } from "@/lib/i18n";

export const metadata = pageMeta("en", "/digitalmarketingconsultant", faqCopy.en.meta);

export default function Page() {
  return <FAQ lang="en" />;
}
