import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import GoodFitCTA from "@/components/GoodFitCTA";

export const metadata: Metadata = { title: "Digital Strategy Consultancy" };

export default function Consultancy() {
  return (
    <>
      <section className="py-20">
        <div className="container-x grid items-center gap-12 md:grid-cols-2">
          <div className="relative aspect-[3/2] overflow-hidden rounded-lg shadow-md">
            <Image src="/images/business-consultant.jpg" alt="Business consultant" fill priority sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
          </div>
          <div>
            <h1 className="text-4xl md:text-5xl">Consultancy</h1>
            <p className="mt-2 text-lg font-semibold text-teal-dark">We Do It Right</p>
            <p className="mt-5 text-ink/85">From strategy to implementation, I’ve got the answer. I will take the time to understand your goals and to translate that into actionable steps.</p>
            <p className="mt-4 text-ink/85">You can decide to do it yourself, and I will coach you and guide you through the process.</p>
            <p className="mt-4 text-ink/85">If this sounds like a good fit, contact me to start working together!</p>
            <Link href="/free-discovery-call" className="btn-primary mt-8">Free Discovery Call</Link>
          </div>
        </div>
      </section>
      <GoodFitCTA />
    </>
  );
}
