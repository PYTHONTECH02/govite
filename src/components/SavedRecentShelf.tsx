"use client";

import { useMemo } from "react";
import Link from "next/link";
import { Bookmark, Clock } from "lucide-react";
import { getAll } from "@/lib/downloads";
import { useLocalLibrary } from "@/lib/storage";
import CoverImage from "./CoverImage";

export default function SavedRecentShelf() {
  const { hydrated, savedSlugs, recentSlugs } = useLocalLibrary();
  const catalog = useMemo(() => getAll(), []);

  const savedItems = useMemo(
    () =>
      savedSlugs
        .map((s) => catalog.find((item) => item.slug === s))
        .filter((x): x is NonNullable<typeof x> => Boolean(x))
        .slice(0, 4),
    [catalog, savedSlugs]
  );

  const recentItems = useMemo(
    () =>
      recentSlugs
        .map((s) => catalog.find((item) => item.slug === s))
        .filter((x): x is NonNullable<typeof x> => Boolean(x))
        .slice(0, 4),
    [catalog, recentSlugs]
  );

  if (!hydrated || (savedItems.length === 0 && recentItems.length === 0)) {
    return null;
  }

  return (
    <section className="mx-auto mt-16 max-w-6xl px-4">
      <div className="grid gap-8 lg:grid-cols-2">
        {savedItems.length > 0 && (
          <div className="rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-5">
            <div className="mb-4 flex items-center justify-between gap-2">
              <h2 className="flex items-center gap-2 font-display text-lg font-bold text-white">
                <Bookmark size={16} className="text-[var(--blue)]" />
                Saved Downloads
              </h2>
              <span className="font-mono text-xs text-[var(--muted)] tabular-nums">
                {savedItems.length} saved
              </span>
            </div>
            <div className="space-y-2.5">
              {savedItems.map((item) => (
                <Link
                  key={item.id}
                  href={`/downloads/${item.slug}`}
                  className="group flex items-center gap-3 rounded-xl border border-[var(--line)]/60 bg-[var(--bg)]/50 p-2.5 transition-colors hover:border-[var(--blue)]"
                >
                  <CoverImage item={item} className="h-11 w-14 shrink-0 rounded-lg" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-white group-hover:text-[var(--blue)]">
                      {item.title}
                    </p>
                    <p className="truncate text-xs text-[var(--muted)]">
                      {item.type} · {item.category} · v{item.version}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {recentItems.length > 0 && (
          <div className="rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-5">
            <div className="mb-4 flex items-center justify-between gap-2">
              <h2 className="flex items-center gap-2 font-display text-lg font-bold text-white">
                <Clock size={16} className="text-[var(--violet)]" />
                Recently Viewed
              </h2>
              <span className="font-mono text-xs text-[var(--muted)] tabular-nums">
                {recentItems.length} recent
              </span>
            </div>
            <div className="space-y-2.5">
              {recentItems.map((item) => (
                <Link
                  key={item.id}
                  href={`/downloads/${item.slug}`}
                  className="group flex items-center gap-3 rounded-xl border border-[var(--line)]/60 bg-[var(--bg)]/50 p-2.5 transition-colors hover:border-[var(--blue)]"
                >
                  <CoverImage item={item} className="h-11 w-14 shrink-0 rounded-lg" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-white group-hover:text-[var(--blue)]">
                      {item.title}
                    </p>
                    <p className="truncate text-xs text-[var(--muted)]">
                      {item.type} · {item.developer} · {item.fileSize}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
