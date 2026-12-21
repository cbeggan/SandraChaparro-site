import { NextResponse, type NextRequest } from "next/server";
import { href } from "@/lib/i18n";

// Also stores the visitor's country in a "cc" cookie so prices show in their currency.
// Sends visitors from Spanish-speaking countries (or with a Spanish browser) to /es
// on their first visit. Once someone picks a language with the EN/ES switcher,
// the "lang" cookie wins and we never redirect against their choice.
const SPANISH_COUNTRIES = new Set([
  "ES", "MX", "AR", "CO", "CL", "PE", "VE", "EC", "GT", "CU", "BO", "DO",
  "HN", "PY", "SV", "NI", "CR", "PA", "UY", "PR", "GQ",
]);
const BOTS = /bot|crawl|spider|slurp|facebookexternalhit|preview|lighthouse/i;

function withCountry(res: NextResponse, request: NextRequest) {
  const country = request.headers.get("x-vercel-ip-country")?.toUpperCase();
  if (country && /^[A-Z]{2}$/.test(country) && request.cookies.get("cc")?.value !== country) {
    res.cookies.set("cc", country, { path: "/", maxAge: 60 * 60 * 24, sameSite: "lax" });
  }
  return res;
}

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  if (pathname === "/es" || pathname.startsWith("/es/")) return withCountry(NextResponse.next(), request);
  if (BOTS.test(request.headers.get("user-agent") ?? "")) return NextResponse.next();

  const chosen = request.cookies.get("lang")?.value;
  let spanish: boolean;
  if (chosen === "en" || chosen === "es") {
    spanish = chosen === "es";
  } else {
    const country = request.headers.get("x-vercel-ip-country")?.toUpperCase() ?? "";
    const browser = (request.headers.get("accept-language") ?? "").split(",")[0].trim().toLowerCase();
    spanish = SPANISH_COUNTRIES.has(country) || browser.startsWith("es");
  }
  if (!spanish) return withCountry(NextResponse.next(), request);

  const url = request.nextUrl.clone();
  url.pathname = href("es", pathname);
  url.search = search;
  const res = NextResponse.redirect(url, 307);
  res.headers.set("Vary", "Accept-Language, Cookie");
  return withCountry(res, request);
}

export const config = {
  // Only real pages: skip Next internals, images, and files like sitemap.xml.
  matcher: ["/((?!_next/|images/|api/|og|.*\\..*).*)"],
};
