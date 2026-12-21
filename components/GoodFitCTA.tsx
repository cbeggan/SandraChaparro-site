import Link from "next/link";

export default function GoodFitCTA() {
  return (
    <section className="bg-mist py-16 text-center">
      <div className="container-x">
        <p className="mx-auto max-w-2xl text-lg text-navy">
          Does it sound like we’d be a good fit? I’d love to hear from you. Contact me and let’s get started.
        </p>
        <Link href="/free-discovery-call" className="btn-primary mt-8">Free Discovery Call</Link>
      </div>
    </section>
  );
}
