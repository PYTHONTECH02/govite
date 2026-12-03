import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Download } from "@/types/download";
import CoverImage from "./CoverImage";

export default function TrendingList({ items }: { items: Download[] }) {
  if (!items.length) {
    return <p className="text-sm text-[var(--muted)]">No listings available right now.</p>;
  }

  return (
    <ol className="divide-y divide-[var(--line)]/70 overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--panel)]">
      {items.map((d, i) => (
        <li key={d.id}>
          <Link
            href={`/downloads/${d.slug}`}
            className="group flex items-center gap-4 px-4 py-3.5 transition-colors hover:bg-white/[0.03]"
          >
            <span className="w-7 shrink-0 font-mono text-sm font-semibold text-slate-500 tabular-nums group-hover:text-[var(--blue)]">
              {String(i + 1).padStart(2, "0")}
            </span>

            <CoverImage
              key={d.coverImage || d.id}
              item={d}
              className="h-12 w-16 shrink-0 rounded-lg"
            />

            <div className="min-w-0 flex-1">
              <p className="truncate font-display text-sm font-bold text-white transition-colors group-hover:text-[var(--blue)]">
                {d.title}
              </p>
              <p className="mt-0.5 truncate text-xs text-[var(--muted)]">
                {d.category} · {d.developer} ·{" "}
                <span className="font-mono tabular-nums">v{d.version}</span>
              </p>
            </div>

            <div className="hidden shrink-0 text-right font-mono text-xs text-slate-400 tabular-nums sm:block">
              {d.fileSize}
            </div>

            <ArrowUpRight
              size={16}
              className="shrink-0 text-slate-500 transition-colors group-hover:text-white"
            />
          </Link>
        </li>
      ))}
    </ol>
  );
}
