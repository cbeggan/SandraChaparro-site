import OnlineAdvertising, { adsCopy } from "@/components/pages/OnlineAdvertising";
import { pageMeta } from "@/lib/i18n";

export const metadata = pageMeta("en", "/online-advertising", adsCopy.en.title);

export default function Page() {
  return <OnlineAdvertising lang="en" />;
}
