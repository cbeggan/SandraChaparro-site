import Ecommerce, { ecommerceCopy } from "@/components/pages/Ecommerce";
import { pageMeta } from "@/lib/i18n";

export const metadata = pageMeta("en", "/ecommerce-implementations", ecommerceCopy.en.title);

export default function Page() {
  return <Ecommerce lang="en" />;
}
