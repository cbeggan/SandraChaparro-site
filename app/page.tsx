import Image from "next/image";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import SocialLinks from "@/components/SocialLinks";
import TrackLink from "@/components/TrackLink";
import Credentials from "@/components/Credentials";
import { site } from "@/lib/site";

// The UAE dirham is pegged to the US dollar.
const AED_PER_USD = 3.6725;

const services = [
  { title: "ECOMMERCE", sub: "Implementation and Management", text: "Get the professional online store that you always wanted to showcase your products, SEO optimized!", usd: 899, href: "/ecommerce-implementations", image: "/images/service-ecommerce.jpg", alt: "Sandra Chaparro ecommerce implementation" },
  { title: "ONLINE ADS", sub: "In Social Media and Google", text: "Stop wasting money on ads that are not selling and get the return on investment you deserve!", usd: 399, href: "/online-advertising", image: "/images/service-online-ads.jpg", alt: "Phone and tablet showing Instagram" },
  { title: "CONSULTANCY", sub: "Strategy, Planning and Implementation", text: "Personalized consultancy to develop and implement a powerful online and offline sales strategy.", usd: 399, href: "/business-growth-strategy", image: "/images/service-consultancy.jpg", alt: "Business consultancy meeting" },
  { title: "COACHING", sub: "Learn to think as a big business", text: "1:1 Business Coaching sessions to evaluate your business ideas, create a business plan and implement growth strategies.", usd: 99, href: "/free-discovery-call", image: "/images/service-coaching.jpg", alt: "Online coaching discussion" },
  { title: "TRAINING", sub: "Digital Marketing Tools Training", text: "Tailored training sessions for you or your team on practical aspects of digital marketing, platforms and solutions.", usd: 499, href: "/free-discovery-call", image: "/images/service-training.jpg", alt: "Virtual team meeting" },
  { title: "NEUROMARKETING", sub: "Consultancy and Implementation", text: "Use neuromarketing techniques to improve the impact of your advertising and the connection with your brand.", usd: 499, href: "/free-discovery-call", image: "/images/service-neuromarketing.jpg", alt: "Woman at a nature store" },
];

export default function Home() {
  return (
    <>
      <section className="relative isolate overflow-hidden">
        <Image src="/images/hero-business-owner.jpg" alt="Female business owner using a laptop" fill priority sizes="100vw" className="-z-10 object-cover" />
        <div className="absolute inset-0 -z-10 bg-navy/80 md:bg-transparent md:bg-gradient-to-r md:from-navy/95 md:via-navy/80 md:to-navy/20" />
        <div className="container-x py-24 text-white text-shadow-hero md:py-36">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#9fe0ec]">Ex-Google &amp; Microsoft · eCommerce &amp; Digital Marketing</p>
          <h1 className="mt-4 max-w-2xl text-4xl font-semibold leading-tight text-white md:text-6xl">Are you struggling to sell your products online?</h1>
          <p className="mt-6 max-w-xl text-lg md:text-xl">
            I will help you to stand out from your competitors, grow your business and get the return on investment you deserve!
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <TrackLink href="/free-discovery-call" event="Book call click" where="hero" className="btn-primary">Book a Free Consultation</TrackLink>
            <TrackLink href={site.whatsapp} event="WhatsApp click" where="hero" className="btn-outline">WhatsApp me</TrackLink>
          </div>
        </div>
      </section>

      <Credentials />

      <section className="bg-mist py-20">
        <div className="container-x text-center">
          <h2 className="text-3xl md:text-4xl">Your online store needs to take off in {new Date().getFullYear()}</h2>
          <div className="mx-auto mt-8 max-w-3xl space-y-5 text-lg text-ink/85">
            <p>You need 2 things for your online business: first, an impactful and beautiful online store with SEO optimization, and second, a strong sales strategy to get the orders you need to expand and grow your business.</p>
            <p>Market your business with ads on the right Social Media networks and let your customers find you easily on Google and other search engines without draining your wallet.</p>
            <p>Get the right digital strategy and implementation plan for your business, or learn how to do it yourself with personalized 1:1 coaching sessions or customized training for you and your team.</p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-x">
          <h2 className="text-center text-3xl md:text-4xl">My Services</h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <article key={s.title} className="flex flex-col overflow-hidden rounded-lg bg-white shadow-md ring-1 ring-mist">
                <div className="relative aspect-[306/226]">
                  <Image src={s.image} alt={s.alt} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h4 className="text-xl tracking-wide">{s.title}</h4>
                  <p className="text-sm font-semibold text-teal-dark">{s.sub}</p>
                  <p className="mt-3 flex-1 text-sm text-ink/80">{s.text}</p>
                  <p className="mt-4 text-sm text-ink/60">From:</p>
                  <p className="text-2xl font-semibold text-navy">US${s.usd.toLocaleString("en-US")}</p>
                  <p className="text-sm text-ink/60">AED {Math.round(s.usd * AED_PER_USD).toLocaleString("en-US")}</p>
                  <Link href={s.href} className="btn-primary mt-5 self-start">Learn More</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-mist py-20">
        <div className="container-x grid items-center gap-12 md:grid-cols-[280px_1fr]">
          <div className="relative mx-auto aspect-square w-64 overflow-hidden rounded-full shadow-lg">
            <Image src="/images/sandra-portrait.jpg" alt="Sandra Chaparro" fill sizes="256px" className="object-cover" />
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl">I am Sandra Chaparro</h2>
            <p className="mt-5 text-lg text-ink/85">I spent 16 years in the corporate world, working for organizations such as Google and Microsoft. Now I am helping entrepreneurs and small and medium businesses to transform their businesses and bring them to the online world.</p>
            <p className="mt-4 text-lg text-ink/85">I am passionate about what I do, and if you want to improve the profitability of your business, position your brand, have a long-term plan and learn to think as a well established company, it is time to talk with me.</p>
            <Link href="/about-me" className="btn-navy mt-8">Find Out More</Link>
          </div>
        </div>
      </section>

      <section id="connect" className="bg-navy py-20 text-white">
        <div className="container-x grid gap-12 md:grid-cols-2">
          <div>
            <h2 className="text-3xl text-white md:text-4xl">Let&apos;s Connect!</h2>
            <p className="mt-5 text-white/85">Get in touch to learn more about how I can drive your online business forward. With a complete set of services, I know how to help you and your business grow and flourish. All you’ve got to do is get in touch with me, through social media or by sending me a quick message here!</p>
            <SocialLinks className="mt-8 text-white" size={32} />
          </div>
          <ContactForm dark />
        </div>
      </section>
    </>
  );
}
