import Image from "next/image";
import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "About Me" };

export default function About() {
  return (
    <section className="py-20">
      <div className="container-x grid items-start gap-12 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <div className="relative mx-auto aspect-[9/16] w-full max-w-sm overflow-hidden rounded-lg shadow-lg">
          <Image src="/images/sandra-about.jpg" alt="Sandra Chaparro - Marketing Consultant Dubai" fill priority sizes="(min-width:768px) 40vw, 100vw" className="object-cover" style={{ objectPosition: "41% 57%" }} />
        </div>
        <div>
          <h1 className="text-4xl md:text-5xl">Sandra Chaparro</h1>
          <p className="mt-2 text-xl font-semibold text-teal-dark">I Deliver Growth</p>
          <div className="mt-6 space-y-5 text-lg text-ink/85">
            <p>I work as a licensed freelancer by Dubai Media City offering my services as eCommerce and Digital Marketing Expert.</p>
            <p>During my 16-year corporate career as Digital Business Consultant I worked with all-sized brands to help them find their one-of-a-kind digital solution that works for them.</p>
            <p>I decided to start my own consulting business out of a strong desire to provide small and medium businesses with the affordable but quality eCommerce and Digital Marketing Services they need to stay ahead and grow their business, and I won’t rest until we achieve those results.</p>
            <p>I dedicate time and work closely with each of my clients to assess, plan, strategize and more importantly, to implement the digital solutions and tools suitable for each of them to produce unparalleled results on sales and business growth.</p>
          </div>
          <a href={site.linkedinProfile} target="_blank" rel="noopener noreferrer" className="btn-navy mt-8">Learn more about me</a>
        </div>
      </div>
    </section>
  );
}
