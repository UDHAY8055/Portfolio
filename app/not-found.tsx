import Link from "next/link";

export default function NotFound() {
  return (
    <main className="max-w-xl mx-auto px-6 py-28 text-center">
      <p className="font-serif text-7xl font-semibold text-accent">404</p>
      <h1 className="mt-4 font-serif text-3xl font-semibold">This page doesn&apos;t exist.</h1>
      <Link href="/" className="mt-8 inline-block rounded-full bg-ink px-6 py-3 font-medium text-white hover:bg-accent transition">
        Back to the portfolio
      </Link>
    </main>
  );
}
