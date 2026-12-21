import Link from "next/link";
import { site } from "@/lib/site";
import { href, ui, type Lang } from "@/lib/i18n";
import SocialLinks from "./SocialLinks";
import TrackLink from "./TrackLink";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Header({ lang }: { lang: Lang }) {
  const t = ui[lang];
  const h = (p: string) => href(lang, p);
  return (
    <header className="sticky top-0 z-40 bg-white/95 shadow-sm backdrop-blur">
      <div className="container-x flex items-center justify-between gap-4 py-4">
        <Link href={h("/")} className="leading-tight">
          <span className="block whitespace-nowrap font-display text-xl font-semibold text-navy sm:text-2xl md:text-[1.7rem]">{site.name}</span>
          <span className="block text-xs font-semibold uppercase tracking-[0.15em] text-teal-dark">{t.tagline}</span>
        </Link>
        <div className="hidden items-center gap-5 md:flex">
          <SocialLinks className="text-navy" size={18} />
          <LanguageSwitcher lang={lang} />
          <TrackLink href={h("/free-discovery-call")} event="Book call click" where="header" className="btn-primary">{t.bookCall}</TrackLink>
        </div>
        <div className="flex items-center gap-2 md:hidden">
          <LanguageSwitcher lang={lang} />
          {/* Mobile menu: no JavaScript needed */}
          <details className="relative">
            <summary className="cursor-pointer list-none rounded border-2 border-navy px-3 py-1.5 text-sm font-semibold text-navy">{t.menu}</summary>
            <nav className="absolute right-0 mt-2 w-72 rounded bg-white p-3 shadow-lg">
              {t.nav.map((item) => (
                <div key={item.path}>
                  <Link href={h(item.path)} className="block py-2 text-navy">{item.label}</Link>
                  {"children" in item && item.children.map((c) => (
                    <Link key={c.path} href={h(c.path)} className="block py-1.5 pl-4 text-sm text-ink/70">{c.label}</Link>
                  ))}
                </div>
              ))}
              <Link href={h("/free-discovery-call")} className="btn-primary mt-3 w-full text-center">{t.bookCall}</Link>
            </nav>
          </details>
        </div>
      </div>
      <nav className="hidden border-t border-mist md:block">
        <ul className="container-x flex flex-wrap gap-x-8 py-3 text-sm">
          {t.nav.map((item) => (
            <li key={item.path} className="group relative">
              <Link href={h(item.path)} className="font-semibold text-navy hover:text-teal-dark">{item.label}</Link>
              {"children" in item && (
                <ul className="invisible absolute left-0 top-full z-50 mt-3 w-72 rounded bg-white p-2 opacity-0 shadow-lg transition group-hover:visible group-hover:opacity-100">
                  {item.children.map((c) => (
                    <li key={c.path}>
                      <Link href={h(c.path)} className="block rounded px-3 py-2 text-navy hover:bg-mist">{c.label}</Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
