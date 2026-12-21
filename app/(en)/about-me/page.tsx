import About, { aboutCopy } from "@/components/pages/About";
import { pageMeta } from "@/lib/i18n";

export const metadata = pageMeta("en", "/about-me", aboutCopy.en.title);

export default function Page() {
  return <About lang="en" />;
}
