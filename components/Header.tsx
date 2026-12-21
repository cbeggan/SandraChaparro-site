import Link from "next/link";
import { nav, site } from "@/lib/site";
import SocialLinks from "./SocialLinks";
import TrackLink from "./TrackLink";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-white/95 shadow-sm backdrop-blur">
      <div className="container-x flex items-center justify-between py-4">
        <Link href="/" className="leading-tight">
          <span className="block font-display text-2xl font-semibold text-navy md:text-[1.7rem]">{site.name}</span>
          <span className="block text-xs font-semibold uppercase tracking-[0.15em] text-teal-dark">Ecommerce &amp; Digital Marketing Expert</span>
        </Link>
        <div className="hidden items-center gap-6 md:flex">
          <SocialLinks className="text-navy" size={18} />
          <TrackLink href="/free-discovery-call" event="Book call click" where="header" className="btn-primary">Book a free call</TrackLink>
        </div>
        {/* Mobile menu: no JavaScript needed */}
        <details className="relative md:hidden">
          <summary className="cursor-pointer list-none rounded border-2 border-navy px-3 py-1.5 text-sm font-semibold text-navy">Menu</summary>
          <nav className="absolute right-0 mt-2 w-64 rounded bg-white p-3 shadow-lg">
            {nav.map((item) => (
              <div key={item.href}>
                <Link href={item.href} className="block py-2 text-navy">{item.label}</Link>
                {item.children?.map((c) => (
                  <Link key={c.href} href={c.href} className="block py-1.5 pl-4 text-sm text-ink/70">{c.label}</Link>
                ))}
              </div>
            ))}
            <Link href="/free-discovery-call" className="btn-primary mt-3 w-full text-center">Book a free call</Link>
          </nav>
        </details>
      </div>
      <nav className="hidden border-t border-mist md:block">
        <ul className="container-x flex flex-wrap gap-x-8 py-3 text-sm">
          {nav.map((item) => (
            <li key={item.href} className="group relative">
              <Link href={item.href} className="font-semibold text-navy hover:text-teal-dark">{item.label}</Link>
              {item.children && (
                <ul className="invisible absolute left-0 top-full z-50 mt-3 w-64 rounded bg-white p-2 opacity-0 shadow-lg transition group-hover:visible group-hover:opacity-100">
                  {item.children.map((c) => (
                    <li key={c.href}>
                      <Link href={c.href} className="block rounded px-3 py-2 text-navy hover:bg-mist">{c.label}</Link>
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
