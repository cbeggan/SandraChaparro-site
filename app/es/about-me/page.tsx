import About, { aboutCopy } from "@/components/pages/About";
import { pageMeta } from "@/lib/i18n";

export const metadata = pageMeta("es", "/about-me", aboutCopy.es.title);

export default function Page() {
  return <About lang="es" />;
}
