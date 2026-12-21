"use client";

import Link from "next/link";
import { track } from "@vercel/analytics";

// A link that records a Vercel Analytics custom event when clicked.
export default function TrackLink({
  href, event, where, className, children, external = false, label,
}: { href: string; event: string; where: string; className?: string; children: React.ReactNode; external?: boolean; label?: string }) {
  const onClick = () => track(event, { where });
  if (external || href.startsWith("http")) {
    return <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className={className} onClick={onClick}>{children}</a>;
  }
  return <Link href={href} aria-label={label} className={className} onClick={onClick}>{children}</Link>;
}
