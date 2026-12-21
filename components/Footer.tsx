import Link from "next/link";
import { site } from "@/lib/site";
import { href, ui, type Lang } from "@/lib/i18n";
import SocialLinks from "./SocialLinks";
import { currentYear } from "@/lib/years";

export default function Footer({ lang }: { lang: Lang }) {
  const t = ui[lang].footer;
  const h = (p: string) => href(lang, p);
  return (
    <footer className="bg-navy-dark text-white/90">
      <div className="container-x grid gap-10 py-14 text-sm md:grid-cols-4">
        <div>
          <h4 className="mb-3 text-white">{t.follow}</h4>
          <SocialLinks className="text-white" />
        </div>
        <div>
          <h4 className="mb-3 text-white">{t.email}</h4>
          <a href={`mailto:${site.email}`} className="hover:text-teal">{site.email}</a>
          <p className="mt-3"><Link href={h("/privacypolicy")} className="hover:text-teal">{t.privacy}</Link></p>
          <p className="mt-1"><Link href={h("/free-discovery-call")} className="hover:text-teal">{t.discovery}</Link></p>
        </div>
        <div>
          <h4 className="mb-3 text-white">{t.phone}</h4>
          <a href={`tel:${site.phone}`} className="hover:text-teal">{site.phone}</a>
        </div>
        <div>
          <h4 className="mb-3 text-white">{t.address}</h4>
          <p>{site.address}</p>
          <p className="mt-3"><Link href={h("/about-me")} className="hover:text-teal">{t.about}</Link></p>
          <p className="mt-1"><Link href={h("/services")} className="hover:text-teal">{t.services}</Link></p>
        </div>
      </div>
      <p className="border-t border-white/10 py-5 text-center text-xs text-white/60">
        ©{currentYear()} Sandra Chaparro · {t.role} · Dubai, UAE
      </p>
    </footer>
  );
}
