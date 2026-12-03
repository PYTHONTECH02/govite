"use client";

import { useCallback, useEffect, useState } from "react";

const SAVED_KEY = "nexdrop:saved-slugs";
const RECENT_KEY = "nexdrop:recent-slugs";
const MAX_RECENT = 8;

function readList(key: string): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === "string") : [];
  } catch {
    return [];
  }
}

function writeList(key: string, value: string[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota / privacy mode errors cleanly
  }
}

export function useLocalLibrary() {
  const [savedSlugs, setSavedSlugs] = useState<string[]>([]);
  const [recentSlugs, setRecentSlugs] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setSavedSlugs(readList(SAVED_KEY));
    setRecentSlugs(readList(RECENT_KEY));
    setHydrated(true);
  }, []);

  const toggleSaved = useCallback((slug: string) => {
    setSavedSlugs((prev) => {
      const next = prev.includes(slug) ? prev.filter((s) => s !== slug) : [slug, ...prev];
      writeList(SAVED_KEY, next);
      return next;
    });
  }, []);

  const recordView = useCallback((slug: string) => {
    setRecentSlugs((prev) => {
      const next = [slug, ...prev.filter((s) => s !== slug)].slice(0, MAX_RECENT);
      writeList(RECENT_KEY, next);
      return next;
    });
  }, []);

  const isSaved = useCallback((slug: string) => savedSlugs.includes(slug), [savedSlugs]);

  return {
    hydrated,
    savedSlugs,
    recentSlugs,
    toggleSaved,
    recordView,
    isSaved,
  };
}
