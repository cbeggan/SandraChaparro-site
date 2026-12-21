import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

const paths = ["", "/services", "/ecommerce-implementations", "/online-advertising", "/business-growth-strategy", "/about-me", "/contact-us", "/digitalmarketingconsultant", "/free-discovery-call", "/privacypolicy"];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((p) => ({ url: `${site.url}${p}` }));
}
