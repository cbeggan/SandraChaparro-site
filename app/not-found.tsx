import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-x py-32 text-center">
      <h1 className="text-4xl">Page not found</h1>
      <Link href="/" className="btn-primary mt-8">Back to home</Link>
    </section>
  );
}
