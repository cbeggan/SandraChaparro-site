import Image from "next/image";
import type { Metadata } from "next";
import CalendlyEmbed from "@/components/CalendlyEmbed";

export const metadata: Metadata = { title: "Free Discovery Call" };

export default function DiscoveryCall() {
  return (
    <section className="py-20">
      <div className="container-x grid items-start gap-12 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <div>
          <h1 className="text-4xl md:text-5xl">Free Discovery Call</h1>
          <p className="mt-3 text-xl font-semibold text-teal-dark">Here is where we will start the route of your business success!</p>
          <div className="mt-6 space-y-5 text-lg text-ink/85">
            <p>I personally take care of your eCommerce set-up, online advertising and strategic needs so you can focus on running your business at its full potential. I am driven by technology as much as coaching and mentoring to ensure I fulfill my key mission of helping my clients achieve their successful future.</p>
            <p>During this first consultation, I will ask you about the current situation of your business and will assess your presence online to advise you on the best approach to take moving forward.</p>
            <p>Also, if you have an online business idea, I will be happy to guide you on how to kick-start your business and will give you some free actionable tips that you can implement yourself.</p>
            <p>Schedule your Discovery Call, so that we can start elevating you to where you deserve to be.</p>
          </div>
          <a href="#book" className="btn-primary mt-8">Pick a time below</a>
        </div>
        <div className="relative hidden aspect-[480/1100] max-h-[560px] overflow-hidden rounded-lg shadow-md md:block">
          <Image src="/images/working-cafe.jpg" alt="Working at a cafe" fill sizes="40vw" className="object-cover" />
        </div>
      </div>
      <div id="book" className="container-x mt-16 scroll-mt-32">
        <h2 className="mb-6 text-center text-3xl">Schedule your Discovery Call</h2>
        <CalendlyEmbed />
      </div>
    </section>
  );
}
