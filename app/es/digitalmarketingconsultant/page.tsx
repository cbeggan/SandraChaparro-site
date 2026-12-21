import FAQ, { faqCopy } from "@/components/pages/FAQ";
import { pageMeta } from "@/lib/i18n";

export const metadata = pageMeta("es", "/digitalmarketingconsultant", faqCopy.es.meta);

export default function Page() {
  return <FAQ lang="es" />;
}
