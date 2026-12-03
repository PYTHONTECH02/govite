"use client";

import Link from "next/link";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto max-w-xl px-4 py-28 text-center">
      <p className="font-mono text-xs text-[var(--blue)]">UNEXPECTED ERROR</p>
      <h1 className="mt-2 font-display text-3xl font-extrabold text-white">
        Something went wrong
      </h1>
      <p className="mt-3 text-sm text-[var(--muted)]">
        We couldn&apos;t load this view right now. You can retry or return to the catalog.
      </p>
      <div className="mt-6 flex justify-center gap-3">
        <button
          type="button"
          onClick={() => reset()}
          className="rounded-xl bg-[var(--violet)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#6d28d9]"
        >
          Try again
        </button>
        <Link
          href="/"
          className="rounded-xl border border-[var(--line)] bg-[var(--panel)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[var(--blue)]"
        >
          Back to home
        </Link>
      </div>
    </div>
  );
}
