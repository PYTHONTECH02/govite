import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Globe2, ShieldCheck } from "lucide-react";
import { getAll, getAllCategories, getCollections } from "@/lib/downloads";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn how NEXDROP curates PC games and desktop software and verifies official HTTPS publisher links.",
};

export default function AboutPage() {
  const listingsCount = getAll().length;
  const categoriesCount = getAllCategories().length;
  const collectionsCount = getCollections().length;

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <header className="border-b border-[var(--line)] pb-8">
        <p className="font-mono text-xs text-[var(--blue)]">ABOUT THE PLATFORM</p>
        <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white md:text-4xl">
          Clean discovery for legitimate PC games and software
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--muted)]">
          NEXDROP is an independent directory built to make finding trustworthy desktop software and PC games straightforward. Instead of wrapping installers in ad-heavy mirrors or hosting third-party binaries, every listing links directly to the publisher&apos;s verified HTTPS release page.
        </p>
      </header>

      <dl className="mt-8 grid grid-cols-3 divide-x divide-[var(--line)] rounded-xl border border-[var(--line)] bg-[var(--panel)] py-5 text-center">
        <div className="px-4">
          <dt className="text-xs text-[var(--muted)]">Curated Releases</dt>
          <dd className="mt-1 font-mono text-2xl font-bold text-white tabular-nums">
            {listingsCount}
          </dd>
        </div>
        <div className="px-4">
          <dt className="text-xs text-[var(--muted)]">Disciplines & Genres</dt>
          <dd className="mt-1 font-mono text-2xl font-bold text-white tabular-nums">
            {categoriesCount}
          </dd>
        </div>
        <div className="px-4">
          <dt className="text-xs text-[var(--muted)]">Collections</dt>
          <dd className="mt-1 font-mono text-2xl font-bold text-white tabular-nums">
            {collectionsCount}
          </dd>
        </div>
      </dl>

      <section className="mt-12 grid gap-6 md:grid-cols-3">
        <div className="rounded-xl border border-[var(--line)] bg-[var(--panel)] p-5">
          <ShieldCheck size={20} className="text-[var(--blue)]" />
          <h2 className="mt-3 font-display text-base font-bold text-white">
            Verified HTTPS Links Only
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
            Every external download button is validated for strict HTTPS transport and displays the exact publisher hostname before you leave NEXDROP.
          </p>
        </div>

        <div className="rounded-xl border border-[var(--line)] bg-[var(--panel)] p-5">
          <CheckCircle2 size={20} className="text-[var(--violet)]" />
          <h2 className="mt-3 font-display text-base font-bold text-white">
            Zero Repackaged Installers
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
            We never mirror, bundle, or modify binaries. Releases come straight from official project repositories, foundations, and studios.
          </p>
        </div>

        <div className="rounded-xl border border-[var(--line)] bg-[var(--panel)] p-5">
          <Globe2 size={20} className="text-[var(--blue)]" />
          <h2 className="mt-3 font-display text-base font-bold text-white">
            Transparent Specifications
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
            Compare version changelogs, file sizes, licenses, and minimum/recommended system requirements before initiating a download.
          </p>
        </div>
      </section>

      <div className="mt-12 flex flex-wrap items-center gap-4 border-t border-[var(--line)] pt-8">
        <Link
          href="/games"
          className="inline-flex items-center gap-2 rounded-xl bg-[var(--violet)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#6d28d9]"
        >
          Browse Games
          <ArrowRight size={15} />
        </Link>
        <Link
          href="/software"
          className="inline-flex items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--panel)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[var(--blue)]"
        >
          Browse Software
        </Link>
        <Link
          href="/contact"
          className="text-sm font-semibold text-[var(--blue)] hover:underline"
        >
          Submit feedback or report a link
        </Link>
      </div>
    </div>
  );
}
