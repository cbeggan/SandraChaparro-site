import type { Lang } from "@/lib/i18n";
import Header from "./Header";
import Footer from "./Footer";
import WhatsAppButton from "./WhatsAppButton";

export default function SiteShell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <div lang={lang}>
      <Header lang={lang} />
      <main>{children}</main>
      <Footer lang={lang} />
      <WhatsAppButton lang={lang} />
    </div>
  );
}
