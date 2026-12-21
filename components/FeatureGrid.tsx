import Image from "next/image";

export type Feature = { title: string; text: string; image: string; alt: string; contain?: boolean };

export default function FeatureGrid({ items }: { items: Feature[] }) {
  return (
    <div className="grid gap-8 sm:grid-cols-2">
      {items.map((f) => (
        <div key={f.title} className="flex items-center gap-5 rounded-lg bg-white p-5 shadow-sm ring-1 ring-mist">
          <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full bg-white">
            <Image src={f.image} alt={f.alt} fill sizes="96px" className={f.contain ? "object-contain p-2" : "object-cover"} />
          </div>
          <div>
            <h3 className="text-xl">{f.title}</h3>
            <p className="mt-1 text-sm text-ink/80">{f.text}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
