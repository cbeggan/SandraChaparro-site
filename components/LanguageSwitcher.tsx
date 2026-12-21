"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { href, stripLang, type Lang } from "@/lib/i18n";

// Remembers the visitor's choice so the automatic redirect never fights it.
function remember(lang: Lang) {
  document.cookie = `lang=${lang}; path=/; max-age=31536000; samesite=lax`;
}

export default function LanguageSwitcher({ lang, className = "" }: { lang: Lang; className?: string }) {
  const path = stripLang(usePathname() || "/");
  const item = (l: Lang, label: string, name: string) =>
    l === lang ? (
      <span aria-current="true" className="rounded-full bg-navy px-2.5 py-1 text-white">{label}</span>
    ) : (
      <Link href={href(l, path)} hrefLang={l} lang={l} aria-label={name} onClick={() => remember(l)} className="rounded-full px-2.5 py-1 text-navy hover:bg-mist">
        {label}
      </Link>
    );
  return (
    <div className={`flex items-center gap-1 text-xs font-semibold ${className}`} role="group" aria-label={lang === "es" ? "Idioma" : "Language"}>
      {item("en", "EN", "English")}
      {item("es", "ES", "Español")}
    </div>
  );
}
