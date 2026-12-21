import Link from "next/link";
import type { Metadata } from "next";
import { Poppins, Questrial } from "next/font/google";
import "./globals.css";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "600"], variable: "--font-poppins" });
const questrial = Questrial({ subsets: ["latin"], weight: "400", variable: "--font-questrial" });

export const metadata: Metadata = { title: "Page not found | Sandra Chaparro", robots: { index: false } };

export default function GlobalNotFound() {
  return (
    <html lang="en" className={`${poppins.variable} ${questrial.variable}`}>
      <body>
        <section className="container-x py-32 text-center">
          <p className="font-display text-2xl text-navy">Sandra Chaparro</p>
          <h1 className="mt-8 text-4xl">Page not found</h1>
          <p className="mt-2 text-ink/70" lang="es">Página no encontrada</p>
          <div className="mt-8 flex justify-center gap-4">
            <Link href="/" className="btn-primary">Back to home</Link>
            <Link href="/es" className="btn-navy" lang="es">Ir al inicio</Link>
          </div>
        </section>
      </body>
    </html>
  );
}
