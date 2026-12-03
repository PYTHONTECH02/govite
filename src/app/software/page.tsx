import type { Metadata } from "next";
import Browse from "@/components/Browse";
import FeaturedSpotlight from "@/components/FeaturedSpotlight";
import SectionHeader from "@/components/SectionHeader";
import TrendingList from "@/components/TrendingList";
import { categories, getByType } from "@/lib/downloads";

export const metadata: Metadata = {
  title: "Software",
  description:
    "Explore creative, development, multimedia, and productivity desktop software linked to verified official releases.",
};

export default async function SoftwarePage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; cat?: string }>;
}) {
  const { q, cat } = await searchParams;
  const software = getByType("Software");
  const featuredApp = software.find((s) => s.featured);
  const popular = software.filter((s) => s.popular).slice(0, 4);
  const recentlyUpdated = [...software]
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .slice(0, 4);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <header className="mb-8">
        <p className="font-mono text-xs text-[var(--blue)]">DESKTOP SOFTWARE CATALOG</p>
        <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white md:text-4xl">
          Software Discovery
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--muted)]">
          Browse verified creative suites, game engines, utilities, and productivity applications directly from their maintainers.
        </p>
      </header>

      {!q && !cat && (
        <>
          {featuredApp && (
            <section className="mb-12">
              <SectionHeader
                title="Featured software"
                subtitle="Editorially selected desktop tool with verified requirements."
              />
              <FeaturedSpotlight item={featuredApp} />
            </section>
          )}

          <section className="mb-12 grid gap-8 lg:grid-cols-2">
            <div>
              <SectionHeader title="Popular software" subtitle="Most frequently visited utilities and suites." />
              <TrendingList items={popular} />
            </div>
            <div>
              <SectionHeader title="Recently updated" subtitle="Latest builds and maintenance releases." />
              <TrendingList items={recentlyUpdated} />
            </div>
          </section>
        </>
      )}

      <SectionHeader title="All software" subtitle="Filter by category, developer, or platform." />
      <Browse
        items={software}
        categories={categories.Software}
        initialQ={q}
        initialCat={cat}
        showDeveloperFilter
        pageSize={6}
      />
    </div>
  );
}
