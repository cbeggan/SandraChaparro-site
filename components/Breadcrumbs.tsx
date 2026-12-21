import Link from "next/link";
import JsonLd from "./JsonLd";
import { site } from "@/lib/site";
import { pages, type PageKey } from "@/lib/pages";
import type { Lang } from "@/lib/i18n";

const SERVICE_CHILDREN: PageKey[] = ["ecommerce", "ads", "consultancy", "coaching", "training", "neuromarketing"];

export default function Breadcrumbs({ page, lang }: { page: PageKey; lang: Lang }) {
  if (page === "home") return null;
  const trail: PageKey[] = ["home", ...(SERVICE_CHILDREN.includes(page) ? (["services"] as PageKey[]) : []), page];
  const items = trail.map((k) => ({ name: pages[k][lang].crumb, path: pages[k][lang].path }));
  return (
    <>
      <nav aria-label={lang === "es" ? "Ruta de navegación" : "Breadcrumb"} className="border-b border-mist bg-white">
        <ol className="container-x flex flex-wrap items-center gap-1 py-2.5 text-xs text-ink/60">
          {items.map((it, i) => (
            <li key={it.path} className="flex items-center gap-1">
              {i > 0 && <span aria-hidden="true">›</span>}
              {i < items.length - 1 ? <Link href={it.path} className="hover:text-teal-dark">{it.name}</Link> : <span aria-current="page" className="text-navy">{it.name}</span>}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: `${site.url}${it.path}` })),
        }}
      />
    </>
  );
}
