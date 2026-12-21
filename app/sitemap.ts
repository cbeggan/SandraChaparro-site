import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { PAGES, LANGS, href } from "@/lib/i18n";

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.flatMap((p) =>
    LANGS.map((lang) => ({
      url: `${site.url}${href(lang, p)}`,
      alternates: { languages: { en: `${site.url}${href("en", p)}`, es: `${site.url}${href("es", p)}` } },
    })),
  );
}
