import Link from "next/link";
import { site } from "@/lib/site";
import SocialLinks from "./SocialLinks";

export default function Footer() {
  return (
    <footer className="bg-navy-dark text-white/90">
      <div className="container-x grid gap-10 py-14 text-sm md:grid-cols-4">
        <div>
          <h4 className="mb-3 text-white">Follow</h4>
          <SocialLinks className="text-white" />
        </div>
        <div>
          <h4 className="mb-3 text-white">Email</h4>
          <a href={`mailto:${site.email}`} className="hover:text-teal">{site.email}</a>
          <p className="mt-3"><Link href="/privacypolicy" className="hover:text-teal">Privacy Policy</Link></p>
          <p className="mt-1"><Link href="/free-discovery-call" className="hover:text-teal">Free Discovery Call</Link></p>
        </div>
        <div>
          <h4 className="mb-3 text-white">Phone</h4>
          <a href={`tel:${site.phone}`} className="hover:text-teal">{site.phone}</a>
        </div>
        <div>
          <h4 className="mb-3 text-white">Address</h4>
          <p>{site.address}</p>
          <p className="mt-3"><Link href="/about-me" className="hover:text-teal">About me</Link></p>
          <p className="mt-1"><Link href="/services" className="hover:text-teal">Services</Link></p>
        </div>
      </div>
      <p className="border-t border-white/10 py-5 text-center text-xs text-white/60">
        ©{new Date().getFullYear()} Sandra Chaparro · Digital Strategy Consultant · Dubai, UAE
      </p>
    </footer>
  );
}
