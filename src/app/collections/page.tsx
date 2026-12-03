/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getCollectionItems, getCollections } from "@/lib/downloads";

export const metadata: Metadata = {
  title: "Collections",
  description: "Curated NEXDROP bundles of verified PC games and desktop software.",
};

export default function CollectionsPage() {
  const allCollections = getCollections();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <header className="mb-10">
        <p className="font-mono text-xs text-[var(--blue)]">CURATED BUNDLES</p>
        <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white md:text-4xl">
          Collections
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--muted)]">
          Thoughtfully grouped software suites and game selections designed for creative workflows, strategy sessions, and daily utility.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        {allCollections.map((col) => {
          const items = getCollectionItems(col.slug);
          return (
            <article
              key={col.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--panel)] transition-colors hover:border-[var(--blue)]/70"
            >
              <Link href={`/collections/${col.slug}`} className="relative block aspect-[16/9] overflow-hidden bg-[var(--panel-elevated)]">
                <img
                  src={col.coverImage}
                  alt={col.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080c18] via-[#080c18]/30 to-transparent" />
                <div className="absolute bottom-4 left-5 right-5">
                  <p className="font-mono text-xs text-[var(--blue)] tabular-nums">
                    {items.length} curated listing{items.length === 1 ? "" : "s"}
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-bold text-white">
                    {col.title}
                  </h2>
                </div>
              </Link>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <p className="text-sm font-medium text-slate-200">{col.subtitle}</p>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                    {col.description}
                  </p>
                  <p className="mt-4 text-xs text-slate-400">
                    Includes:{" "}
                    <span className="text-slate-200">
                      {items.map((i) => i.title).join(" · ")}
                    </span>
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[var(--line)]/60">
                  <Link
                    href={`/collections/${col.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--blue)] transition-colors hover:text-white"
                  >
                    Explore collection
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
