"use client";

import Link from "next/link";
import { Bookmark, ExternalLink } from "lucide-react";
import type { Download } from "@/types/download";
import { hostOf, isSafeUrl } from "@/lib/downloads";
import { useLocalLibrary } from "@/lib/storage";
import CoverImage from "./CoverImage";

export default function DownloadCard({
  item,
  variant = "grid",
}: {
  item: Download;
  variant?: "grid" | "list";
}) {
  const href = `/downloads/${item.slug}`;
  const { hydrated, isSaved, toggleSaved } = useLocalLibrary();
  const saved = hydrated && isSaved(item.slug);

  if (variant === "list") {
    return (
      <article className="group flex flex-col gap-4 rounded-xl border border-[var(--line)] bg-[var(--panel)] p-4 transition-colors duration-200 hover:border-[var(--blue)]/70 sm:flex-row sm:items-center">
        <Link href={href} className="w-full shrink-0 overflow-hidden rounded-lg sm:w-44">
          <CoverImage item={item} className="aspect-[16/10] w-full" />
        </Link>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--muted)]">
            <span className="font-semibold text-[var(--blue)]">{item.type}</span>
            <span aria-hidden="true">·</span>
            <span>{item.category}</span>
            <span aria-hidden="true">·</span>
            <span>{item.developer}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{item.releaseYear}</span>
          </div>

          <h3 className="mt-1 font-display text-lg font-bold tracking-tight text-white">
            <Link href={href} className="transition-colors hover:text-[var(--blue)]">
              {item.title}
            </Link>
          </h3>

          <p className="mt-1 line-clamp-2 text-sm text-[var(--muted)]">
            {item.shortDescription}
          </p>

          <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-slate-400 tabular-nums">
            <span>v{item.version}</span>
            <span aria-hidden="true">·</span>
            <span>{item.fileSize}</span>
            <span aria-hidden="true">·</span>
            <span className="font-sans">{item.platforms.join(" / ")}</span>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2 sm:flex-col sm:items-end">
          <Link
            href={href}
            className="inline-flex items-center justify-center whitespace-nowrap rounded-lg bg-[var(--violet)] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#6d28d9]"
          >
            View details
          </Link>
          <div className="flex items-center gap-2">
            {isSafeUrl(item.downloadUrl) && (
              <a
                href={item.downloadUrl}
                target="_blank"
                rel="noopener noreferrer nofollow"
                title={`Official download on ${hostOf(item.downloadUrl)}`}
                className="inline-flex items-center gap-1 whitespace-nowrap rounded-lg border border-[var(--line)] px-3 py-1.5 text-xs font-medium text-[var(--muted)] transition-colors hover:border-white/30 hover:text-white"
              >
                <ExternalLink size={12} />
                Source
              </a>
            )}
            <button
              type="button"
              onClick={() => toggleSaved(item.slug)}
              aria-label={saved ? `Remove ${item.title} from saved` : `Save ${item.title}`}
              aria-pressed={saved}
              className={`rounded-lg border p-1.5 transition-colors ${
                saved
                  ? "border-[var(--blue)] bg-[var(--blue)]/15 text-[var(--blue)]"
                  : "border-[var(--line)] text-[var(--muted)] hover:border-white/30 hover:text-white"
              }`}
            >
              <Bookmark size={14} fill={saved ? "currentColor" : "none"} />
            </button>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--panel)] transition-transform duration-200 ease-out hover:-translate-y-0.5 hover:border-[var(--blue)]/70">
      <Link href={href} tabIndex={-1} aria-hidden className="block overflow-hidden">
        <CoverImage item={item} className="aspect-[4/3] w-full" />
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between gap-2 text-xs text-[var(--muted)]">
          <p className="truncate">
            <span className="font-semibold text-[var(--blue)]">{item.type}</span>
            <span aria-hidden="true"> · </span>
            <span>{item.category}</span>
          </p>
          <button
            type="button"
            onClick={() => toggleSaved(item.slug)}
            aria-label={saved ? `Remove ${item.title} from saved` : `Save ${item.title}`}
            aria-pressed={saved}
            className={`shrink-0 rounded-md p-1 transition-colors ${
              saved
                ? "text-[var(--blue)]"
                : "text-slate-500 hover:bg-white/5 hover:text-white"
            }`}
          >
            <Bookmark size={14} fill={saved ? "currentColor" : "none"} />
          </button>
        </div>

        <h3 className="mt-1.5 font-display text-base font-bold leading-snug tracking-tight text-white">
          <Link href={href} className="transition-colors hover:text-[var(--blue)]">
            {item.title}
          </Link>
        </h3>

        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-[var(--muted)]">
          {item.shortDescription}
        </p>

        <div className="mt-auto pt-4">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 border-t border-[var(--line)]/60 pt-3 font-mono text-xs text-slate-400 tabular-nums">
            <span>v{item.version}</span>
            <span aria-hidden="true">·</span>
            <span>{item.fileSize}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate font-sans">{item.platforms.join(" / ")}</span>
          </div>

          <Link
            href={href}
            className="mt-3 block w-full rounded-lg border border-[var(--line)] bg-[var(--panel-elevated)] py-2 text-center text-xs font-semibold text-white transition-colors hover:border-[var(--violet)] hover:bg-[var(--violet)]"
          >
            View details
          </Link>
        </div>
      </div>
    </article>
  );
}
