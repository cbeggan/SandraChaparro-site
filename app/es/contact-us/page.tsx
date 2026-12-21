import Contact, { contactCopy } from "@/components/pages/Contact";
import { pageMeta } from "@/lib/i18n";

export const metadata = pageMeta("es", "/contact-us", contactCopy.es.meta);

export default function Page() {
  return <Contact lang="es" />;
}
