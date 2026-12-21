import Consultancy, { consultancyCopy } from "@/components/pages/Consultancy";
import { pageMeta } from "@/lib/i18n";

export const metadata = pageMeta("en", "/business-growth-strategy", consultancyCopy.en.title);

export default function Page() {
  return <Consultancy lang="en" />;
}
