import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { pages, pageKeys } from "@/lib/pages";

export default function sitemap(): MetadataRoute.Sitemap {
  return pageKeys.flatMap((k) =>
    (["en", "es"] as const).map((lang) => ({
      url: `${site.url}${pages[k][lang].path}`,
      changeFrequency: "monthly" as const,
      priority: k === "home" ? 1 : k === "privacy" ? 0.2 : 0.7,
      alternates: { languages: { en: `${site.url}${pages[k].en.path}`, es: `${site.url}${pages[k].es.path}` } },
    })),
  );
}
