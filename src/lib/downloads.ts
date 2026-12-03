import { downloads } from "@/data/downloads";
import { categoryCatalog } from "@/data/categories";
import { collections } from "@/data/collections";
import type { CategoryInfo, CuratedCollection, Download, DownloadType, SearchSuggestion } from "@/types/download";

const published = () => downloads.filter((d) => d.status === "published");

export const getAll = (): Download[] => published();

export const getBySlug = (s: string): Download | undefined =>
  published().find((x) => x.slug === s);

export const getByType = (t: DownloadType): Download[] =>
  published().filter((x) => x.type === t);

export const getFeatured = (): Download[] =>
  published().filter((x) => x.featured);

export const getLatest = (n = 4): Download[] =>
  [...published()].sort((a, b) => b.releaseDate.localeCompare(a.releaseDate)).slice(0, n);

export const getRecentlyUpdated = (n = 4): Download[] =>
  [...published()].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)).slice(0, n);

export const getTrending = (n = 6): Download[] =>
  published().filter((x) => x.trending).slice(0, n);

export const getTrendingGames = (n = 4): Download[] =>
  published().filter((x) => x.type === "Game" && (x.trending || x.popular)).slice(0, n);

export const getPopularSoftware = (n = 4): Download[] =>
  published().filter((x) => x.type === "Software" && x.popular).slice(0, n);

export const getCollections = (): CuratedCollection[] => collections;

export const getCollectionBySlug = (slug: string): CuratedCollection | undefined =>
  collections.find((c) => c.slug === slug);

export const getCollectionItems = (slug: string): Download[] => {
  const col = getCollectionBySlug(slug);
  if (!col) return [];
  return col.itemSlugs
    .map((itemSlug) => getBySlug(itemSlug))
    .filter((item): item is Download => Boolean(item));
};

export const getAllCategories = (): (CategoryInfo & { count: number })[] => {
  const items = published();
  return categoryCatalog.map((cat) => ({
    ...cat,
    count: items.filter((d) => d.category === cat.name && d.type === cat.type).length,
  }));
};

export const getRelatedDownloads = (item: Download, limit = 4): Download[] => {
  return published()
    .filter((candidate) => candidate.id !== item.id)
    .map((candidate) => {
      let score = 0;
      if (candidate.type === item.type) score += 3;
      if (candidate.category === item.category) score += 5;
      const sharedTags = candidate.tags.filter((t) => item.tags.includes(t)).length;
      score += sharedTags * 2;
      if (candidate.developer === item.developer) score += 2;
      return { candidate, score };
    })
    .sort((a, b) => b.score - a.score || b.candidate.updatedAt.localeCompare(a.candidate.updatedAt))
    .slice(0, limit)
    .map((entry) => entry.candidate);
};

export const getFilterFacets = (items: Download[]) => {
  const categoriesList = [...new Set(items.map((i) => i.category))].sort();
  const platformsList = [...new Set(items.flatMap((i) => i.platforms))].sort();
  const developersList = [...new Set(items.map((i) => i.developer))].sort();
  const yearsList = [...new Set(items.map((i) => i.releaseYear))].sort((a, b) => b - a);
  return {
    categories: categoriesList,
    platforms: platformsList,
    developers: developersList,
    years: yearsList,
  };
};

export const getSearchSuggestions = (query: string, limit = 6): SearchSuggestion[] => {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  const matchedDownloads: SearchSuggestion[] = published()
    .filter((item) =>
      `${item.title} ${item.category} ${item.developer} ${item.tags.join(" ")}`.toLowerCase().includes(q)
    )
    .slice(0, limit)
    .map((item) => ({
      kind: "download",
      title: item.title,
      subtitle: `${item.type} · ${item.category} · ${item.version}`,
      href: `/downloads/${item.slug}`,
      type: item.type,
    }));

  const matchedCategories: SearchSuggestion[] = categoryCatalog
    .filter((cat) => `${cat.name} ${cat.type}`.toLowerCase().includes(q))
    .slice(0, 2)
    .map((cat) => ({
      kind: "category",
      title: cat.name,
      subtitle: `Browse ${cat.type} category`,
      href: `/${cat.type === "Game" ? "games" : "software"}?cat=${encodeURIComponent(cat.name)}`,
      type: cat.type,
    }));

  const matchedCollections: SearchSuggestion[] = collections
    .filter((col) => `${col.title} ${col.subtitle}`.toLowerCase().includes(q))
    .slice(0, 2)
    .map((col) => ({
      kind: "collection",
      title: col.title,
      subtitle: "Curated collection",
      href: `/collections/${col.slug}`,
    }));

  return [...matchedDownloads, ...matchedCategories, ...matchedCollections].slice(0, limit);
};

export const isSafeUrl = (u: string | null): u is string => {
  try {
    return !!u && new URL(u).protocol === "https:";
  } catch {
    return false;
  }
};

export const gradient = (d: Download) => {
  const h = (Number(d.id) * 47 + 235) % 360;
  return `linear-gradient(135deg, hsl(${h} 58% 26%), hsl(${(h + 55) % 360} 68% 12%))`;
};

export const categories = {
  Game: ["Strategy", "Action", "Adventure", "Racing", "Simulation"],
  Software: ["Development", "Multimedia", "Utilities", "Productivity"],
};

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });

export const hostOf = (u: string) => new URL(u).hostname.replace(/^www\./, "");
