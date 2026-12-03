import Link from "next/link";
import { HardDrive, Monitor, Package, Tag } from "lucide-react";
import type { Download } from "@/types/download";
import CoverImage from "./CoverImage";
export default function DownloadCard({ item }: { item: Download }) {
  const href = `/downloads/${item.slug}`;
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--panel)] transition duration-300 hover:-translate-y-1 hover:border-[var(--violet)] hover:shadow-[0_12px_40px_-12px_rgba(139,92,246,.55)]">
      <Link href={href} tabIndex={-1} aria-hidden className="relative block">
        <CoverImage key={item.coverImage} item={item} className="aspect-[4/3]" />
        <span className="absolute left-3 top-3 rounded-full bg-black/55 px-2.5 py-1 text-xs font-semibold backdrop-blur">{item.type}</span>
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <p className="inline-flex items-center gap-1 text-xs font-medium text-[var(--blue)]"><Tag size={12} />{item.category}</p>
        <h3 className="mt-1 font-bold leading-snug"><Link href={href} className="hover:text-[var(--blue)]">{item.title}</Link></h3>
        <p className="mt-1 line-clamp-2 text-sm text-slate-400">{item.shortDescription}</p>
        <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-400">
          <li className="inline-flex items-center gap-1"><Package size={13} />v{item.version}</li>
          <li className="inline-flex items-center gap-1"><HardDrive size={13} />{item.fileSize}</li>
          <li className="inline-flex items-center gap-1"><Monitor size={13} />{item.platforms.join(" / ")}</li>
        </ul>
        <Link href={href} className="mt-auto block rounded-lg bg-white/5 py-2 text-center text-sm font-semibold transition group-hover:bg-gradient-to-r group-hover:from-[var(--violet)] group-hover:to-[var(--blue)]">
          <span className="mt-4 block">View details</span>
        </Link>
      </div>
    </article>
  );
}
