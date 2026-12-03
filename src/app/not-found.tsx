import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-28 text-center">
      <p className="font-mono text-xs text-[var(--blue)]">404 · NOT FOUND</p>
      <h1 className="mt-2 font-display text-3xl font-extrabold text-white">
        Listing not found
      </h1>
      <p className="mt-3 text-sm text-[var(--muted)]">
        That game, software title, or collection doesn&apos;t exist or may have been moved.
      </p>
      <div className="mt-6 flex justify-center gap-3">
        <Link
          href="/"
          className="rounded-xl bg-[var(--violet)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#6d28d9]"
        >
          Back to home
        </Link>
        <Link
          href="/search"
          className="rounded-xl border border-[var(--line)] bg-[var(--panel)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[var(--blue)]"
        >
          Search catalog
        </Link>
      </div>
    </div>
  );
}
