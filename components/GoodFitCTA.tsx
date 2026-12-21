import Link from "next/link";
import { href, ui, type Lang } from "@/lib/i18n";

export default function GoodFitCTA({ lang }: { lang: Lang }) {
  return (
    <section className="bg-mist py-16 text-center">
      <div className="container-x">
        <p className="mx-auto max-w-2xl text-lg text-navy">{ui[lang].goodFit}</p>
        <Link href={href(lang, "/free-discovery-call")} className="btn-primary mt-8">{ui[lang].discoveryCall}</Link>
      </div>
    </section>
  );
}
