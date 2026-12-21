// Prices shown depend on where the visitor is (Vercel's IP country, set in proxy.ts):
// Europe -> euros, UAE -> dirhams with US dollars alongside, everywhere else -> US dollars.
export type Region = "eu" | "ae" | "us";

export type Price = { usd: number; eur: number };

// Euro prices: US$ converted at about 0.86 and rounded to the nearest 5. Edit freely.
export const prices = {
  ecommerce: { usd: 899, eur: 775 },
  ads: { usd: 399, eur: 345 },
  consultancy: { usd: 399, eur: 345 },
  coaching: { usd: 99, eur: 85 },
  training: { usd: 499, eur: 430 },
  neuromarketing: { usd: 499, eur: 430 },
} satisfies Record<string, Price>;

// The UAE dirham is pegged to the US dollar.
export const AED_PER_USD = 3.6725;

const EUROPE = new Set([
  "AD", "AL", "AT", "BA", "BE", "BG", "BY", "CH", "CY", "CZ", "DE", "DK", "EE", "ES", "FI", "FO", "FR", "GB", "GG", "GI",
  "GR", "HR", "HU", "IE", "IM", "IS", "IT", "JE", "LI", "LT", "LU", "LV", "MC", "MD", "ME", "MK", "MT", "NL", "NO", "PL",
  "PT", "RO", "RS", "SE", "SI", "SK", "SM", "UA", "VA", "XK",
]);

export function regionFor(country: string | undefined | null): Region {
  const c = (country ?? "").toUpperCase();
  if (c === "AE") return "ae";
  if (EUROPE.has(c)) return "eu";
  return "us";
}

const fmt = (n: number) => n.toLocaleString("en-US");

export function formatPrice(p: Price, region: Region, lang: "en" | "es") {
  if (region === "eu") return { main: lang === "es" ? `${fmt(p.eur)} €` : `€${fmt(p.eur)}`, secondary: null };
  if (region === "ae") return { main: `AED ${fmt(Math.round(p.usd * AED_PER_USD))}`, secondary: `US$${fmt(p.usd)}` };
  return { main: `US$${fmt(p.usd)}`, secondary: null };
}
