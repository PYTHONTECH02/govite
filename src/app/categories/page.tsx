import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import { getAllCategories } from "@/lib/downloads";

export const metadata: Metadata = {
  title: "Categories",
  description: "Explore every PC game genre and desktop software category indexed on NEXDROP.",
};

export default function CategoriesPage() {
  const all = getAllCategories();
  const gameCategories = all.filter((c) => c.type === "Game");
  const softwareCategories = all.filter((c) => c.type === "Software");

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <header className="mb-10">
        <p className="font-mono text-xs text-[var(--blue)]">DIRECTORY TAXONOMY</p>
        <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white md:text-4xl">
          Categories
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--muted)]">
          Browse structured game genres and software disciplines to jump straight to relevant verified releases.
        </p>
      </header>

      <section className="mb-14">
        <SectionHeader
          title="PC Game Genres"
          subtitle="Explore strategy, simulation, adventure, racing, and action titles."
          href="/games"
          linkLabel="All games"
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {gameCategories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/games?cat=${encodeURIComponent(cat.name)}`}
              className="group flex flex-col justify-between rounded-xl border border-[var(--line)] bg-[var(--panel)] p-5 transition-colors hover:border-[var(--blue)]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[var(--blue)]">Games</span>
                  <span className="font-mono text-xs text-slate-400 tabular-nums">
                    {cat.count} release{cat.count === 1 ? "" : "s"}
                  </span>
                </div>
                <h3 className="mt-2 font-display text-lg font-bold text-white group-hover:text-[var(--blue)]">
                  {cat.name}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted)]">
                  {cat.description}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-white">
                Browse {cat.name}
                <ArrowRight size={13} />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <SectionHeader
          title="Software Categories"
          subtitle="Find game engines, 3D suites, media studios, utilities, and productivity apps."
          href="/software"
          linkLabel="All software"
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {softwareCategories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/software?cat=${encodeURIComponent(cat.name)}`}
              className="group flex flex-col justify-between rounded-xl border border-[var(--line)] bg-[var(--panel)] p-5 transition-colors hover:border-[var(--violet)]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[var(--violet)]">Software</span>
                  <span className="font-mono text-xs text-slate-400 tabular-nums">
                    {cat.count} release{cat.count === 1 ? "" : "s"}
                  </span>
                </div>
                <h3 className="mt-2 font-display text-lg font-bold text-white group-hover:text-[var(--blue)]">
                  {cat.name}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted)]">
                  {cat.description}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-white">
                Browse {cat.name}
                <ArrowRight size={13} />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
