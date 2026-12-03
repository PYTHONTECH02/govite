import Link from "next/link";
import { Flame } from "lucide-react";
import type { Download } from "@/types/download";
import CoverImage from "./CoverImage";
export default function TrendingList({ items }: { items: Download[] }) {
  if (!items.length) return <p className="text-sm text-slate-400">No trending items yet.</p>;
  return (
    <ol className="grid gap-3 md:grid-cols-2">
      {items.map((d, i) => (
        <li key={d.id}>
          <Link href={`/downloads/${d.slug}`} className="group flex items-center gap-4 rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-3 transition hover:border-[var(--blue)] hover:bg-white/5">
            <span className="w-7 text-center text-2xl font-black text-slate-600 group-hover:text-[var(--blue)]">{i + 1}</span>
            <CoverImage key={d.coverImage} item={d} className="h-16 w-16 shrink-0 rounded-xl" />
            <span className="min-w-0 flex-1"><span className="block truncate font-bold">{d.title}</span><span className="block text-xs text-slate-400">{d.category} · {d.type} · {d.fileSize}</span></span>
            <Flame size={18} className="shrink-0 text-orange-400" aria-label="Trending" />
          </Link>
        </li>
      ))}
    </ol>
  );
}
