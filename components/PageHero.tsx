import Image from "next/image";

export default function PageHero({ title, subtitle, image, alt }: { title: string; subtitle?: string; image: string; alt: string }) {
  return (
    <section className="relative isolate overflow-hidden">
      <Image src={image} alt={alt} fill priority sizes="100vw" className="-z-10 object-cover" />
      <div className="absolute inset-0 -z-10 bg-navy/80" />
      <div className="container-x py-24 text-white text-shadow-hero md:py-32">
        <h1 className="max-w-3xl text-4xl text-white md:text-5xl">{title}</h1>
        {subtitle && <p className="mt-6 max-w-3xl text-lg font-extralight md:text-xl">{subtitle}</p>}
      </div>
    </section>
  );
}
