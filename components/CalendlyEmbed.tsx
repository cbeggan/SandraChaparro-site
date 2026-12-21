"use client";

import Script from "next/script";
import { useEffect } from "react";
import { track } from "@vercel/analytics";
import { site } from "@/lib/site";

// Inline Calendly booking, so visitors book without leaving the site.
export default function CalendlyEmbed() {
  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.origin === "https://calendly.com" && e.data?.event === "calendly.event_scheduled") {
        track("Discovery call booked");
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  return (
    <>
      <div
        className="calendly-inline-widget min-h-[700px] w-full overflow-hidden rounded-lg shadow-md ring-1 ring-mist"
        data-url={`${site.calendly}?hide_gdpr_banner=1&primary_color=4fabbd`}
      />
      <Script src="https://assets.calendly.com/assets/external/widget.js" strategy="lazyOnload" />
      <p className="mt-3 text-center text-sm text-ink/60">
        Calendar not loading? <a href={site.calendly} target="_blank" rel="noopener noreferrer" className="text-teal-dark underline">Open it in Calendly</a>.
      </p>
    </>
  );
}
