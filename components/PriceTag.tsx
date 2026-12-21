"use client";

import { useEffect, useState } from "react";
import { formatPrice, regionFor, type Price, type Region } from "@/lib/pricing";
import type { Lang } from "@/lib/i18n";

// Pages are pre-rendered in US dollars; once loaded, this switches to the visitor's
// currency using the country cookie that proxy.ts sets.
export default function PriceTag({ price, lang, className = "" }: { price: Price; lang: Lang; className?: string }) {
  const [region, setRegion] = useState<Region>("us");
  useEffect(() => {
    const m = document.cookie.match(/(?:^|; )cc=([A-Z]{2})/);
    setRegion(regionFor(m?.[1]));
  }, []);
  const { main, secondary } = formatPrice(price, region, lang);
  return (
    <span className={className}>
      <span className="block text-2xl font-semibold text-navy">{main}</span>
      {secondary && <span className="block text-sm text-ink/60">{secondary}</span>}
    </span>
  );
}
