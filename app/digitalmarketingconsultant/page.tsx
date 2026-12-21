import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = { title: "FAQ" };

const faqs = [
  { q: "What is the Sandra Chaparro - Digital Strategy Consultant client onboarding process?", a: ["The first step starts with our Discovery Call, where we can both decide if we are a good fit to work together.", "During this call, I will get a general overview of the situation of your business and I will create a proposal for you, including my recommended approach and investment.", "Once we decide to work together we will have weekly synchronization meetings to review the progress and take corrective actions if needed."] },
  { q: "What other services does Sandra Chaparro - Digital Strategy Consultant provide?", a: ["I provide digital marketing, business strategy and sales techniques coaching on a 1:1 basis.", "If you need training for your marketing or sales team, I can create training classes 100% customized to your business needs."] },
  { q: "Do you only work with entrepreneurs and small businesses or can you help older, more established businesses as well?", a: ["With my solid experience of over 16 years in the corporate world, I can offer my services to more mature businesses and help them navigate through the challenge of change and digital transformation. For further information, please get in touch and I will be happy to work with you."] },
];

export default function FAQ() {
  return (
    <section className="py-20">
      <div className="container-x max-w-3xl">
        <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a.join(" ") } })) }} />
        <h1 className="text-4xl md:text-5xl">FAQs</h1>
        <p className="mt-2 font-semibold text-teal-dark">General Info</p>
        <div className="mt-10 divide-y divide-mist border-y border-mist">
          {faqs.map((f, i) => (
            <details key={f.q} className="group py-5" open={i === 0}>
              <summary className="cursor-pointer list-none font-display text-xl text-navy marker:hidden">
                <span className="mr-2 inline-block text-teal-dark transition group-open:rotate-45">+</span>{f.q}
              </summary>
              <div className="mt-4 space-y-3 pl-6 text-ink/85">{f.a.map((p) => <p key={p}>{p}</p>)}</div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
