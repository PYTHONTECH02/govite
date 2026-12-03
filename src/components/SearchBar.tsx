"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowUpRight, FolderKanban, Layers, Search, X } from "lucide-react";
import { getSearchSuggestions } from "@/lib/downloads";

export default function SearchBar({
  autoFocus = false,
  initialValue = "",
  placeholder = "Search PC games, software, developers, or tags...",
  onDone,
}: {
  autoFocus?: boolean;
  initialValue?: string;
  placeholder?: string;
  onDone?: () => void;
}) {
  const router = useRouter();
  const [query, setQuery] = useState(initialValue);
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);

  const suggestions = useMemo(() => getSearchSuggestions(query, 6), [query]);

  useEffect(() => {
    setQuery(initialValue);
  }, [initialValue]);

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const submitSearch = (value = query) => {
    const trimmed = value.trim();
    setOpen(false);
    router.push(trimmed ? `/search?q=${encodeURIComponent(trimmed)}` : "/search");
    onDone?.();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!open || suggestions.length === 0) {
      if (e.key === "Escape") setOpen(false);
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % suggestions.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (prev <= 0 ? suggestions.length - 1 : prev - 1));
    } else if (e.key === "Escape") {
      setOpen(false);
      setActiveIndex(-1);
    } else if (e.key === "Enter" && activeIndex >= 0 && suggestions[activeIndex]) {
      e.preventDefault();
      const target = suggestions[activeIndex];
      setOpen(false);
      router.push(target.href);
      onDone?.();
    }
  };

  return (
    <div ref={containerRef} className="relative mx-auto w-full max-w-2xl">
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          submitSearch();
        }}
        className="flex w-full items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--panel)] p-1.5 transition-colors focus-within:border-[var(--blue)]"
      >
        <Search size={18} className="ml-2.5 shrink-0 text-[var(--muted)]" aria-hidden="true" />
        <input
          autoFocus={autoFocus}
          role="combobox"
          value={query}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
            setActiveIndex(-1);
          }}
          onKeyDown={handleKeyDown}
          aria-label="Search games and software"
          aria-controls="nexdrop-search-suggestions"
          aria-expanded={open && suggestions.length > 0}
          aria-autocomplete="list"
          placeholder={placeholder}
          className="min-w-0 flex-1 bg-transparent px-1.5 py-2 text-sm text-white outline-none placeholder:text-slate-500"
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setActiveIndex(-1);
            }}
            aria-label="Clear search query"
            className="rounded-lg p-1.5 text-[var(--muted)] transition-colors hover:bg-white/5 hover:text-white"
          >
            <X size={16} />
          </button>
        )}
        <button
          type="submit"
          className="shrink-0 whitespace-nowrap rounded-lg bg-[var(--violet)] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#6d28d9]"
        >
          Search
        </button>
      </form>

      {open && query.trim().length > 0 && (
        <div
          id="nexdrop-search-suggestions"
          role="listbox"
          aria-label="Search suggestions"
          className="absolute left-0 right-0 top-[calc(100%+0.5rem)] z-50 overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--panel)] shadow-2xl shadow-black/60"
        >
          {suggestions.length > 0 ? (
            <ul className="divide-y divide-[var(--line)]/60">
              {suggestions.map((item, idx) => (
                <li key={`${item.kind}-${item.href}`}>
                  <Link
                    href={item.href}
                    onClick={() => {
                      setOpen(false);
                      onDone?.();
                    }}
                    className={`flex items-center justify-between gap-3 px-4 py-3 text-left transition-colors ${
                      idx === activeIndex ? "bg-[var(--panel-elevated)]" : "hover:bg-white/[0.04]"
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--bg)] text-[var(--blue)]">
                        {item.kind === "category" ? (
                          <Layers size={15} />
                        ) : item.kind === "collection" ? (
                          <FolderKanban size={15} />
                        ) : (
                          <Search size={14} />
                        )}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-white">{item.title}</p>
                        <p className="truncate text-xs text-[var(--muted)]">{item.subtitle}</p>
                      </div>
                    </div>
                    <ArrowUpRight size={15} className="shrink-0 text-[var(--muted)]" />
                  </Link>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => submitSearch()}
                  className="flex w-full items-center justify-between bg-[var(--panel-elevated)]/60 px-4 py-2.5 text-xs font-semibold text-[var(--blue)] transition-colors hover:bg-[var(--panel-elevated)]"
                >
                  <span>View all results for &ldquo;{query.trim()}&rdquo;</span>
                  <ArrowUpRight size={14} />
                </button>
              </li>
            </ul>
          ) : (
            <div className="px-4 py-4 text-sm text-[var(--muted)]">
              No direct matches for &ldquo;{query.trim()}&rdquo;. Press Enter to search all fields.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
