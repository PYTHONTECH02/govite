/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { artwork } from "@/data/artwork";
import { getAll, getAllCategories, getCollections } from "@/lib/downloads";
import SearchBar from "./SearchBar";

export default function Hero() {
  const totalCount = getAll().length;
  const categoryCount = getAllCategories().length;
  const collectionCount = getCollections().length;

  return (
    <section className="relative overflow-hidden border-b border-[var(--line)]/70">
      <div className="pointer-events-none absolute inset-0">
        <img
          src={artwork.heroShowcase}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#080c18]/75 via-[#080c18]/80 to-[#080c18]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-16 text-center md:pb-20 md:pt-20">
        <p className="font-mono text-xs font-medium tracking-wider text-[var(--blue)]">
          VERIFIED EXTERNAL DIRECTORY · {totalCount} CURATED RELEASES
        </p>

        <h1 className="mx-auto mt-4 max-w-3xl font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-[3.5rem] md:leading-[1.08]">
          Discover PC games and software from{" "}
          <span className="bg-gradient-to-r from-[var(--violet)] to-[var(--blue)] bg-clip-text text-transparent">
            official sources
          </span>
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[var(--muted)] md:text-lg">
          Compare versions, system requirements, and changelogs in one dark-first catalog, then download directly from each publisher&apos;s verified HTTPS release page.
        </p>

        <div className="mt-8">
          <SearchBar />
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/games"
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-[var(--violet)] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#6d28d9]"
          >
            Explore Games
            <ArrowRight size={15} />
          </Link>
          <Link
            href="/software"
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl border border-[var(--line)] bg-[var(--panel)] px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-[var(--blue)] hover:text-[var(--blue)]"
          >
            Explore Software
          </Link>
        </div>

        <dl className="mx-auto mt-10 grid max-w-2xl grid-cols-3 divide-x divide-[var(--line)] rounded-xl border border-[var(--line)] bg-[var(--panel)]/85 py-3.5 text-center">
          <div className="px-3">
            <dt className="text-xs text-[var(--muted)]">Verified Listings</dt>
            <dd className="mt-0.5 font-mono text-base font-semibold text-white tabular-nums">
              {totalCount}
            </dd>
          </div>
          <div className="px-3">
            <dt className="text-xs text-[var(--muted)]">Categories</dt>
            <dd className="mt-0.5 font-mono text-base font-semibold text-white tabular-nums">
              {categoryCount}
            </dd>
          </div>
          <div className="px-3">
            <dt className="text-xs text-[var(--muted)]">Collections</dt>
            <dd className="mt-0.5 font-mono text-base font-semibold text-white tabular-nums">
              {collectionCount}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
