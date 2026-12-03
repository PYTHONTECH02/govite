/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Hero from "@/components/Hero";
import FeaturedSpotlight from "@/components/FeaturedSpotlight";
import DownloadCard from "@/components/DownloadCard";
import DownloadGrid from "@/components/DownloadGrid";
import TrendingList from "@/components/TrendingList";
import SectionHeader from "@/components/SectionHeader";
import SavedRecentShelf from "@/components/SavedRecentShelf";
import {
  formatDate,
  getAllCategories,
  getCollections,
  getFeatured,
  getLatest,
  getPopularSoftware,
  getRecentlyUpdated,
  getTrendingGames,
} from "@/lib/downloads";

const sectionWrap = "mx-auto mt-16 max-w-6xl px-4";

export default function Home() {
  const [leadFeatured, ...secondaryFeatured] = getFeatured();
  const trendingGames = getTrendingGames(4);
  const popularSoftware = getPopularSoftware(4);
  const latestAdditions = getLatest(4);
  const popularCategories = getAllCategories();
  const curatedCollections = getCollections();
  const recentlyUpdated = getRecentlyUpdated(6);

  return (
    <>
      <Hero />

      <SavedRecentShelf />

      {leadFeatured && (
        <section className={sectionWrap}>
          <SectionHeader
            title="Featured downloads"
            subtitle="Flagship games and software verified for direct publisher release."
            href="/search"
            linkLabel="Browse catalog"
          />
          <FeaturedSpotlight item={leadFeatured} />
          {secondaryFeatured.length > 0 && (
            <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {secondaryFeatured.slice(0, 3).map((item) => (
                <DownloadCard key={item.id} item={item} />
              ))}
            </div>
          )}
        </section>
      )}

      <section className={sectionWrap}>
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeader
              title="Trending games"
              subtitle="Strategy, simulation, and multiplayer standouts."
              href="/games"
              linkLabel="All games"
            />
            <TrendingList items={trendingGames} />
          </div>

          <div>
            <SectionHeader
              title="Popular software"
              subtitle="Trusted creative suites and desktop utilities."
              href="/software"
              linkLabel="All software"
            />
            <TrendingList items={popularSoftware} />
          </div>
        </div>
      </section>

      <section className={sectionWrap}>
        <SectionHeader
          title="Latest additions"
          subtitle="Newest releases added to the NEXDROP catalog."
          href="/search"
          linkLabel="View all"
        />
        <DownloadGrid items={latestAdditions} />
      </section>

      <section className={sectionWrap}>
        <SectionHeader
          title="Popular categories"
          subtitle="Jump straight into a game genre or software discipline."
          href="/categories"
          linkLabel="All categories"
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {popularCategories.slice(0, 6).map((cat) => (
            <Link
              key={`${cat.type}-${cat.slug}`}
              href={`/${cat.type === "Game" ? "games" : "software"}?cat=${encodeURIComponent(cat.name)}`}
              className="group flex flex-col justify-between rounded-xl border border-[var(--line)] bg-[var(--panel)] p-5 transition-colors hover:border-[var(--blue)]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[var(--blue)]">{cat.type}</span>
                  <span className="font-mono text-xs text-slate-400 tabular-nums">
                    {cat.count} listing{cat.count === 1 ? "" : "s"}
                  </span>
                </div>
                <h3 className="mt-2 font-display text-lg font-bold text-white transition-colors group-hover:text-[var(--blue)]">
                  {cat.name}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-sm text-[var(--muted)]">
                  {cat.description}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-slate-300 group-hover:text-white">
                Explore {cat.name}
                <ArrowRight size={13} />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className={sectionWrap}>
        <SectionHeader
          title="Curated collections"
          subtitle="Purpose-built bundles for creators, strategists, and everyday workflows."
          href="/collections"
          linkLabel="All collections"
        />
        <div className="grid gap-5 md:grid-cols-2">
          {curatedCollections.map((col) => (
            <Link
              key={col.id}
              href={`/collections/${col.slug}`}
              className="group grid overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--panel)] transition-colors hover:border-[var(--violet)] sm:grid-cols-5"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[var(--panel-elevated)] sm:col-span-2 sm:aspect-auto">
                <img
                  src={col.coverImage}
                  alt={col.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080c18]/75 via-transparent to-transparent" />
              </div>
              <div className="flex flex-col justify-center p-5 sm:col-span-3">
                <p className="font-mono text-xs text-[var(--blue)] tabular-nums">
                  {col.itemSlugs.length} curated items
                </p>
                <h3 className="mt-1 font-display text-lg font-bold text-white group-hover:text-[var(--blue)]">
                  {col.title}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-sm text-[var(--muted)]">
                  {col.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-white">
                  Open collection
                  <ArrowRight size={13} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className={sectionWrap}>
        <SectionHeader
          title="Recently updated"
          subtitle="Latest version releases and security or feature updates."
          href="/search?sort=updated"
          linkLabel="See all updates"
        />
        <div className="overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--panel)]">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead className="border-b border-[var(--line)] bg-[var(--panel-elevated)]/60 text-xs text-[var(--muted)]">
                <tr>
                  <th className="px-4 py-3 font-semibold">Release</th>
                  <th className="px-4 py-3 font-semibold">Type & Category</th>
                  <th className="px-4 py-3 font-semibold">Version</th>
                  <th className="px-4 py-3 font-semibold">Size</th>
                  <th className="px-4 py-3 text-right font-semibold">Updated</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--line)]/60">
                {recentlyUpdated.map((item) => (
                  <tr key={item.id} className="transition-colors hover:bg-white/[0.02]">
                    <td className="px-4 py-3.5">
                      <Link
                        href={`/downloads/${item.slug}`}
                        className="font-display font-semibold text-white hover:text-[var(--blue)]"
                      >
                        {item.title}
                      </Link>
                    </td>
                    <td className="px-4 py-3.5 text-[var(--muted)]">
                      {item.type} · {item.category}
                    </td>
                    <td className="px-4 py-3.5 font-mono text-xs text-slate-300 tabular-nums">
                      v{item.version}
                    </td>
                    <td className="px-4 py-3.5 font-mono text-xs text-[var(--muted)] tabular-nums">
                      {item.fileSize}
                    </td>
                    <td className="px-4 py-3.5 text-right font-mono text-xs text-[var(--muted)] tabular-nums">
                      {formatDate(item.updatedAt)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
