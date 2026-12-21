import DiscoveryCall, { discoveryCopy } from "@/components/pages/DiscoveryCall";
import { pageMeta } from "@/lib/i18n";

export const metadata = pageMeta("en", "/free-discovery-call", discoveryCopy.en.title);

export default function Page() {
  return <DiscoveryCall lang="en" />;
}
