// Proof band: the facts below all come from Sandra's own site copy.
const stats = [
  { value: "16+", label: "years in digital business consulting" },
  { value: "Google · Microsoft", label: "corporate background" },
  { value: "1:1", label: "personal work with every client" },
  { value: "Dubai", label: "licensed by Dubai Media City" },
];

export default function Credentials() {
  return (
    <section aria-label="Experience" className="border-b border-mist bg-white">
      <dl className="container-x grid grid-cols-2 gap-y-8 py-10 text-center md:grid-cols-4">
        {stats.map((s) => (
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
