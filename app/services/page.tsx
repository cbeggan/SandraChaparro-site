import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Services" };

const items = [
  { title: "Ecommerce Implementation", tag: "Results You’ll Love", text: "Boost your brand identity and don’t let potential customers pass you by with my outstanding ecommerce implementation service. We will work together to merge our creative visions and to come up with the right value proposition for your products.", href: "/ecommerce-implementations", image: "/images/services-online-shopping.jpg", alt: "Online shopping" },
  { title: "Online Advertising", tag: "Let Me Handle Everything", text: "My approach to online advertising, built on audience segmentation and customer behavior, will give your business that sales boost it needs. Whether I am asked to start from scratch or act as advisor of your growth plan — we’ll work together to achieve the best possible results.", href: "/online-advertising", image: "/images/services-advertising.jpg", alt: "Advertising analytics dashboard" },
  { title: "Business Growth Strategy", tag: "Together We Will Do It Right", text: "With my strategy service, I will take the time to understand your brand and find the most effective way to convey that to your audience. From strategy to implementation, I’ve got the answer.", href: "/business-growth-strategy", image: "/images/services-strategy.jpg", alt: "Strategy planning on a whiteboard" },
];

export default function Services() {
  return (
    <section className="py-20">
      <div className="container-x">
        <h1 className="text-center text-4xl md:text-5xl">Services</h1>
        <div className="mt-14 space-y-16">
          {items.map((s, i) => (
            <div key={s.title} className={`grid items-center gap-10 md:grid-cols-2 ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg shadow-md">
                <Image src={s.image} alt={s.alt} fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
              </div>
              <div>
                <h2 className="text-3xl">{s.title}</h2>
                <p className="mt-2 font-semibold text-teal-dark">{s.tag}</p>
                <p className="mt-4 text-ink/85">{s.text}</p>
                <Link href={s.href} className="btn-primary mt-6">Find Out More</Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
