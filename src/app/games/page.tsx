import type { Metadata } from "next";
import Browse from "@/components/Browse";
import FeaturedSpotlight from "@/components/FeaturedSpotlight";
import SectionHeader from "@/components/SectionHeader";
import { categories, getByType } from "@/lib/downloads";

export const metadata: Metadata = {
  title: "Games",
  description:
    "Discover curated PC games with genre, platform, release year, and developer filters plus verified official download links.",
};

export default async function GamesPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; cat?: string }>;
}) {
  const { q, cat } = await searchParams;
  const games = getByType("Game");
  const featuredGame = games.find((g) => g.featured);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <header className="mb-8">
        <p className="font-mono text-xs text-[var(--blue)]">PC GAMES CATALOG</p>
        <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white md:text-4xl">
          Games Discovery
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--muted)]">
          Filter across strategy, simulation, adventure, racing, and action releases with verified system requirements and publisher links.
        </p>
      </header>

      {featuredGame && !q && !cat && (
        <section className="mb-12">
          <SectionHeader
            title="Featured game"
            subtitle="Highlighted release from the PC games catalog."
          />
          <FeaturedSpotlight item={featuredGame} />
        </section>
      )}

      <Browse
        items={games}
        categories={categories.Game}
        initialQ={q}
        initialCat={cat}
        showYearFilter
        showDeveloperFilter
        pageSize={6}
      />
    </div>
  );
}
