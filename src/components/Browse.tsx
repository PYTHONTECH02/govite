"use client";

import { useMemo, useState } from "react";
import { LayoutGrid, List, RotateCcw, Search, X } from "lucide-react";
import type { Download, DownloadType } from "@/types/download";
import { getFilterFacets } from "@/lib/downloads";
import DownloadGrid from "./DownloadGrid";

const controlClass =
  "rounded-lg border border-[var(--line)] bg-[var(--panel)] px-3 py-2 text-sm text-white outline-none transition-colors focus:border-[var(--blue)]";

export default function Browse({
  items,
  categories,
  initialQ = "",
  initialCat = "All",
  initialSort = "updated",
  showTypeFilter = false,
  showYearFilter = false,
  showDeveloperFilter = true,
  pageSize = 6,
}: {
  items: Download[];
  categories: string[];
  initialQ?: string;
  initialCat?: string;
  initialSort?: "updated" | "latest" | "az";
  showTypeFilter?: boolean;
  showYearFilter?: boolean;
  showDeveloperFilter?: boolean;
  pageSize?: number;
}) {
  const [q, setQ] = useState(initialQ);
  const [typeFilter, setTypeFilter] = useState<"All" | DownloadType>("All");
  const [cat, setCat] = useState(
    initialCat && categories.includes(initialCat) ? initialCat : "All"
  );
  const [plat, setPlat] = useState("All");
  const [dev, setDev] = useState("All");
  const [year, setYear] = useState("All");
  const [sort, setSort] = useState<"updated" | "latest" | "az">(initialSort);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [visibleCount, setVisibleCount] = useState(pageSize);

  const facets = useMemo(() => getFilterFacets(items), [items]);

  const activeCategories = useMemo(() => {
    if (!showTypeFilter || typeFilter === "All") return categories;
    return [
      ...new Set(items.filter((i) => i.type === typeFilter).map((i) => i.category)),
    ].sort();
  }, [categories, items, showTypeFilter, typeFilter]);

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    return items
      .filter((item) => {
        if (showTypeFilter && typeFilter !== "All" && item.type !== typeFilter) {
          return false;
        }
        if (cat !== "All" && item.category !== cat) return false;
        if (plat !== "All" && !item.platforms.includes(plat)) return false;
        if (showDeveloperFilter && dev !== "All" && item.developer !== dev) return false;
        if (showYearFilter && year !== "All" && String(item.releaseYear) !== year) {
          return false;
        }
        if (term) {
          const haystack = `${item.title} ${item.shortDescription} ${item.category} ${item.developer} ${item.publisher} ${item.tags.join(" ")}`.toLowerCase();
          if (!haystack.includes(term)) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sort === "az") return a.title.localeCompare(b.title);
        if (sort === "latest") return b.releaseDate.localeCompare(a.releaseDate);
        return b.updatedAt.localeCompare(a.updatedAt);
      });
  }, [
    items,
    q,
    showTypeFilter,
    typeFilter,
    cat,
    plat,
    showDeveloperFilter,
    dev,
    showYearFilter,
    year,
    sort,
  ]);

  const hasActiveFilters =
    q.trim() !== "" ||
    typeFilter !== "All" ||
    cat !== "All" ||
    plat !== "All" ||
    dev !== "All" ||
    year !== "All";

  const resetAll = () => {
    setQ("");
    setTypeFilter("All");
    setCat("All");
    setPlat("All");
    setDev("All");
    setYear("All");
    setVisibleCount(pageSize);
  };

  const visibleItems = filtered.slice(0, visibleCount);
  const remaining = filtered.length - visibleItems.length;

  return (
    <div>
      <div className="mb-6 space-y-3 rounded-xl border border-[var(--line)] bg-[var(--panel)]/65 p-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative min-w-[220px] flex-1">
            <Search
              size={16}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted)]"
            />
            <input
              value={q}
              onChange={(e) => {
                setQ(e.target.value);
                setVisibleCount(pageSize);
              }}
              aria-label="Filter by keyword"
              placeholder="Filter by name, developer, or tag..."
              className={`${controlClass} w-full pl-9 pr-8`}
            />
            {q && (
              <button
                type="button"
                onClick={() => setQ("")}
                aria-label="Clear filter text"
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-[var(--muted)] hover:text-white"
              >
                <X size={14} />
              </button>
            )}
          </div>

          {showTypeFilter && (
            <div
              className="flex items-center gap-1 rounded-lg border border-[var(--line)] bg-[var(--bg)] p-1"
              role="group"
              aria-label="Filter by type"
            >
              {(["All", "Game", "Software"] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => {
                    setTypeFilter(t);
                    setCat("All");
                    setVisibleCount(pageSize);
                  }}
                  className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                    typeFilter === t
                      ? "bg-[var(--violet)] text-white"
                      : "text-[var(--muted)] hover:text-white"
                  }`}
                >
                  {t === "All" ? "All Types" : t === "Game" ? "Games" : "Software"}
                </button>
              ))}
            </div>
          )}

          <div
            className="flex items-center gap-1 rounded-lg border border-[var(--line)] bg-[var(--bg)] p-1"
            role="group"
            aria-label="Display layout"
          >
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              aria-label="Grid view"
              aria-pressed={viewMode === "grid"}
              className={`rounded-md p-1.5 transition-colors ${
                viewMode === "grid"
                  ? "bg-[var(--panel-elevated)] text-[var(--blue)]"
                  : "text-[var(--muted)] hover:text-white"
              }`}
            >
              <LayoutGrid size={16} />
            </button>
            <button
              type="button"
              onClick={() => setViewMode("list")}
              aria-label="List view"
              aria-pressed={viewMode === "list"}
              className={`rounded-md p-1.5 transition-colors ${
                viewMode === "list"
                  ? "bg-[var(--panel-elevated)] text-[var(--blue)]"
                  : "text-[var(--muted)] hover:text-white"
              }`}
            >
              <List size={16} />
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            value={cat}
            onChange={(e) => {
              setCat(e.target.value);
              setVisibleCount(pageSize);
            }}
            aria-label="Category filter"
            className={controlClass}
          >
            <option value="All">All Categories</option>
            {activeCategories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <select
            value={plat}
            onChange={(e) => {
              setPlat(e.target.value);
              setVisibleCount(pageSize);
            }}
            aria-label="Platform filter"
            className={controlClass}
          >
            <option value="All">All Platforms</option>
            {facets.platforms.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>

          {showDeveloperFilter && (
            <select
              value={dev}
              onChange={(e) => {
                setDev(e.target.value);
                setVisibleCount(pageSize);
              }}
              aria-label="Developer filter"
              className={controlClass}
            >
              <option value="All">All Developers</option>
              {facets.developers.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          )}

          {showYearFilter && (
            <select
              value={year}
              onChange={(e) => {
                setYear(e.target.value);
                setVisibleCount(pageSize);
              }}
              aria-label="Release year filter"
              className={controlClass}
            >
              <option value="All">All Release Years</option>
              {facets.years.map((y) => (
                <option key={y} value={String(y)}>
                  {y}
                </option>
              ))}
            </select>
          )}

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as "updated" | "latest" | "az")}
            aria-label="Sort order"
            className={controlClass}
          >
            <option value="updated">Recently Updated</option>
            <option value="latest">Newest Release Year</option>
            <option value="az">Title (A–Z)</option>
          </select>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetAll}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-[var(--line)] px-3 py-2 text-xs font-semibold text-[var(--blue)] transition-colors hover:border-[var(--blue)]"
            >
              <RotateCcw size={13} />
              Reset filters
            </button>
          )}
        </div>
      </div>

      <div className="mb-4 flex items-center justify-between text-xs text-[var(--muted)]">
        <p aria-live="polite" className="font-mono tabular-nums">
          Showing {visibleItems.length} of {filtered.length} listing
          {filtered.length === 1 ? "" : "s"}
        </p>
        {hasActiveFilters && (
          <p className="text-[var(--muted)]">Filters applied</p>
        )}
      </div>

      <DownloadGrid items={visibleItems} viewMode={viewMode} />

      {remaining > 0 && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => setVisibleCount((c) => c + pageSize)}
            className="rounded-xl border border-[var(--line)] bg-[var(--panel)] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[var(--blue)] hover:text-[var(--blue)]"
          >
            Load more ({remaining} remaining)
          </button>
        </div>
      )}
    </div>
  );
}
