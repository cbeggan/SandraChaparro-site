import type { Metadata } from "next";
import { site } from "./site";

export const rootMetadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  icons: { icon: "/favicon.png" },
  // Set NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION in Vercel if you verify Search Console with an HTML tag.
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } : undefined,
};
