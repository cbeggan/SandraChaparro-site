import Home from "@/components/pages/Home";
import { pageMeta } from "@/lib/i18n";

export const metadata = pageMeta("en", "/", null);

export default function Page() {
  return <Home lang="en" />;
}
