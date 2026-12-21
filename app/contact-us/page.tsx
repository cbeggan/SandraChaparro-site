import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Contact" };

export default function Contact() {
  return (
    <section className="py-20">
      <div className="container-x max-w-3xl">
        <h1 className="text-4xl md:text-5xl">Contact me!</h1>
        <div className="mt-10"><ContactForm /></div>
        <p className="mt-10 text-sm text-ink/70">
          Or email <a href={`mailto:${site.email}`} className="text-teal-dark underline">{site.email}</a>, call <a href={`tel:${site.phone}`} className="text-teal-dark underline">{site.phone}</a>, or <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="text-teal-dark underline">message me on WhatsApp</a>.
        </p>
      </div>
    </section>
  );
}
