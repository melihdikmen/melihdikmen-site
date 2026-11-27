import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-xl px-5 py-24 text-center">
      <h2>404 · Sayfa yok</h2>
      <p className="mb-6">Page not found.</p>
      <Link href="/" className="ob fill">
        melihdikmen.com
      </Link>
    </main>
  );
}
