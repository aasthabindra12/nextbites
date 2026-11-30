import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center p-8 text-center">
      <h1 className="text-3xl font-bold">404 — Recipe Not Found</h1>
      <p className="mt-3 text-neutral-600">
        We couldn&apos;t find the recipe or page you were looking for.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-lg bg-black px-5 py-2.5 text-sm font-medium text-white hover:bg-neutral-800"
      >
        Back to all recipes
      </Link>
    </main>
  );
}