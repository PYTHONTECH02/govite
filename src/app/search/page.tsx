import type { Metadata } from "next";
import Link from "next/link";
import Browse from "@/components/Browse";
import SearchBar from "@/components/SearchBar";
import { getAll, getAllCategories } from "@/lib/downloads";

export const metadata: Metadata = {
  title: "Search",
  description: "Search across all PC games, desktop software, categories, and collections on NEXDROP.",
};

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; sort?: string }>;
}) {
  const { q, sort } = await searchParams;
  const items = getAll();
  const cats = getAllCategories();
  const initialSort =
    sort === "az" || sort === "latest" || sort === "updated" ? sort : "updated";

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <header className="mb-8">
        <p className="font-mono text-xs text-[var(--blue)]">GLOBAL SEARCH</p>
        <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white md:text-4xl">
          Search Catalog
        </h1>
        <p className="mt-2 text-sm text-[var(--muted)]">
          Search across games, software, developers, and technical tags simultaneously.
        </p>
        <div className="mt-6 max-w-2xl">
          <SearchBar initialValue={q ?? ""} />
        </div>
      </header>

      <Browse
        key={`${q ?? ""}-${initialSort}`}
        items={items}
        categories={[...new Set(items.map((i) => i.category))].sort()}
        initialQ={q ?? ""}
        initialSort={initialSort}
        showTypeFilter
        showYearFilter
        showDeveloperFilter
        pageSize={8}
      />

      <section className="mt-14 border-t border-[var(--line)] pt-8">
        <h2 className="font-display text-lg font-bold text-white">Browse by Category</h2>
        <div className="mt-4 flex flex-wrap gap-2.5">
          {cats.map((c) => (
            <Link
              key={`${c.type}-${c.slug}`}
              href={`/${c.type === "Game" ? "games" : "software"}?cat=${encodeURIComponent(c.name)}`}
              className="rounded-lg border border-[var(--line)] bg-[var(--panel)] px-3.5 py-2 text-xs font-semibold text-[var(--muted)] transition-colors hover:border-[var(--blue)] hover:text-white"
            >
              {c.name} ({c.count})
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
