import Contact, { contactCopy } from "@/components/pages/Contact";
import { pageMeta } from "@/lib/i18n";

export const metadata = pageMeta("en", "/contact-us", contactCopy.en.meta);

export default function Page() {
  return <Contact lang="en" />;
}
