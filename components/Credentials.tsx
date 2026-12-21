import { ui, type Lang } from "@/lib/i18n";

// Proof band: the facts below all come from Sandra's own site copy.
export default function Credentials({ lang }: { lang: Lang }) {
  return (
    <section aria-label={lang === "es" ? "Experiencia" : "Experience"} className="border-b border-mist bg-white">
      <dl className="container-x grid grid-cols-2 gap-y-8 py-10 text-center md:grid-cols-4">
        {ui[lang].credentials.map((s) => (
          <div key={s.label} className="px-3">
            <dt className="sr-only">{s.label}</dt>
            <dd className="font-display text-2xl font-semibold text-navy md:text-3xl">{s.value}</dd>
            <dd className="mt-1 text-sm text-ink/70">{s.label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
