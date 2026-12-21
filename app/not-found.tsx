import Link from "next/link";
import SiteShell from "@/components/SiteShell";

export default function NotFound() {
  return (
    <SiteShell lang="en">
      <section className="container-x py-32 text-center">
        <h1 className="text-4xl">Page not found</h1>
        <p className="mt-2 text-ink/70" lang="es">Página no encontrada</p>
        <div className="mt-8 flex justify-center gap-4">
          <Link href="/" className="btn-primary">Back to home</Link>
          <Link href="/es" className="btn-navy" lang="es">Ir al inicio</Link>
        </div>
      </section>
    </SiteShell>
  );
}
